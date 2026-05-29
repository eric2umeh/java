package com.eric.operationshub.service;

import com.eric.operationshub.dto.order.OrderItemRequest;
import com.eric.operationshub.dto.order.OrderItemResponse;
import com.eric.operationshub.dto.order.OrderRequest;
import com.eric.operationshub.dto.order.OrderResponse;
import com.eric.operationshub.entity.Order;
import com.eric.operationshub.entity.OrderItem;
import com.eric.operationshub.entity.Product;
import com.eric.operationshub.enums.OrderStatus;
import com.eric.operationshub.exception.ResourceNotFoundException;
import com.eric.operationshub.repository.OrderRepository;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductService productService;

    public OrderService(OrderRepository orderRepository, ProductService productService) {
        this.orderRepository = orderRepository;
        this.productService = productService;
    }

    public List<OrderResponse> findAll() {
        return orderRepository.findAll().stream().map(this::toResponse).toList();
    }

    public OrderResponse findById(Long id) {
        return toResponse(getOrder(id));
    }

    @Transactional
    public OrderResponse create(OrderRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();

        Order order = new Order();
        order.setOrderNumber("PO-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        order.setStatus(OrderStatus.DRAFT);
        order.setCreatedByEmail(email);

        BigDecimal total = BigDecimal.ZERO;

        for (OrderItemRequest itemRequest : request.items()) {
            Product product = productService.getProduct(itemRequest.productId());
            if (!product.isActive()) {
                throw new IllegalArgumentException("Product is inactive: " + product.getSku());
            }

            OrderItem item = new OrderItem();
            item.setProduct(product);
            item.setQuantity(itemRequest.quantity());
            item.setUnitPrice(product.getUnitPrice());
            item.setLineTotal(product.getUnitPrice().multiply(BigDecimal.valueOf(itemRequest.quantity())));
            order.addItem(item);
            total = total.add(item.getLineTotal());
        }

        order.setTotalAmount(total);
        return toResponse(orderRepository.save(order));
    }

    @Transactional
    public OrderResponse approve(Long id) {
        Order order = getOrder(id);
        if (order.getStatus() != OrderStatus.DRAFT) {
            throw new IllegalArgumentException("Only DRAFT orders can be approved");
        }

        for (OrderItem item : order.getItems()) {
            Product product = item.getProduct();
            if (product.getStockQuantity() < item.getQuantity()) {
                throw new IllegalArgumentException("Insufficient stock for product: " + product.getSku());
            }
            product.setStockQuantity(product.getStockQuantity() - item.getQuantity());
        }

        order.setStatus(OrderStatus.APPROVED);
        return toResponse(orderRepository.save(order));
    }

    @Transactional
    public OrderResponse fulfill(Long id) {
        Order order = getOrder(id);
        if (order.getStatus() != OrderStatus.APPROVED) {
            throw new IllegalArgumentException("Only APPROVED orders can be fulfilled");
        }
        order.setStatus(OrderStatus.FULFILLED);
        return toResponse(orderRepository.save(order));
    }

    private Order getOrder(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + id));
    }

    private OrderResponse toResponse(Order order) {
        List<OrderItemResponse> items = order.getItems().stream()
                .map(item -> new OrderItemResponse(
                        item.getId(),
                        item.getProduct().getId(),
                        item.getProduct().getName(),
                        item.getQuantity(),
                        item.getUnitPrice(),
                        item.getLineTotal()))
                .toList();

        return new OrderResponse(
                order.getId(),
                order.getOrderNumber(),
                order.getStatus(),
                order.getCreatedByEmail(),
                order.getTotalAmount(),
                items,
                order.getCreatedAt(),
                order.getUpdatedAt());
    }
}

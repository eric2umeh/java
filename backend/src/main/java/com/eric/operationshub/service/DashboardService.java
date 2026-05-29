package com.eric.operationshub.service;

import com.eric.operationshub.dto.dashboard.DashboardResponse;
import com.eric.operationshub.repository.OrderRepository;
import com.eric.operationshub.repository.ProductRepository;
import com.eric.operationshub.repository.SupplierRepository;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final SupplierRepository supplierRepository;
    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;
    private final ProductService productService;
    private final OrderService orderService;

    public DashboardService(
            SupplierRepository supplierRepository,
            ProductRepository productRepository,
            OrderRepository orderRepository,
            ProductService productService,
            OrderService orderService) {
        this.supplierRepository = supplierRepository;
        this.productRepository = productRepository;
        this.orderRepository = orderRepository;
        this.productService = productService;
        this.orderService = orderService;
    }

    public DashboardResponse getSummary() {
        var lowStockProducts = productService.findLowStock();

        return new DashboardResponse(
                supplierRepository.count(),
                productRepository.count(),
                orderRepository.count(),
                lowStockProducts.size(),
                lowStockProducts,
                orderService.findAll().stream().limit(5).toList());
    }
}

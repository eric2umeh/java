package com.eric.operationshub.repository;

import com.eric.operationshub.entity.Order;
import com.eric.operationshub.enums.OrderStatus;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, Long> {
    Optional<Order> findByOrderNumber(String orderNumber);
    List<Order> findTop10ByOrderByCreatedAtDesc();
    List<Order> findByStatus(OrderStatus status);
}

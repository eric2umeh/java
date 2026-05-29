package com.eric.operationshub.repository;

import com.eric.operationshub.entity.Product;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
    Optional<Product> findBySku(String sku);
    List<Product> findByStockQuantityLessThanEqualAndActiveTrue(int reorderLevel);
    boolean existsBySku(String sku);
}

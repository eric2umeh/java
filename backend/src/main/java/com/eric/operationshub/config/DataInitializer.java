package com.eric.operationshub.config;

import com.eric.operationshub.entity.Product;
import com.eric.operationshub.entity.Supplier;
import com.eric.operationshub.entity.User;
import com.eric.operationshub.enums.Role;
import com.eric.operationshub.repository.ProductRepository;
import com.eric.operationshub.repository.SupplierRepository;
import com.eric.operationshub.repository.UserRepository;
import java.math.BigDecimal;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final SupplierRepository supplierRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(
            UserRepository userRepository,
            SupplierRepository supplierRepository,
            ProductRepository productRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.supplierRepository = supplierRepository;
        this.productRepository = productRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seedUsers();
        seedBusinessData();
    }

    private void seedUsers() {
        createUserIfMissing("admin@operationshub.com", "System Admin", Role.ADMIN);
        createUserIfMissing("manager@operationshub.com", "Ops Manager", Role.MANAGER);
        createUserIfMissing("staff@operationshub.com", "Warehouse Staff", Role.STAFF);
    }

    private void createUserIfMissing(String email, String fullName, Role role) {
        if (userRepository.existsByEmail(email)) {
            return;
        }

        User user = new User();
        user.setEmail(email);
        user.setFullName(fullName);
        user.setRole(role);
        user.setPassword(passwordEncoder.encode("Password123!"));
        userRepository.save(user);
    }

    private void seedBusinessData() {
        if (supplierRepository.count() > 0) {
            return;
        }

        Supplier supplier = new Supplier();
        supplier.setName("Lisbon Supply Co.");
        supplier.setEmail("contact@lisbonsupply.pt");
        supplier.setPhone("+351-910-000-000");
        supplier.setAddress("Rua Augusta 100, Lisbon");
        supplier = supplierRepository.save(supplier);

        createProduct("SKU-001", "Office Chair", "Ergonomic office chair", "120.00", 15, 5, supplier);
        createProduct("SKU-002", "Standing Desk", "Height adjustable desk", "350.00", 8, 3, supplier);
        createProduct("SKU-003", "Label Printer", "Thermal label printer", "89.99", 2, 5, supplier);
    }

    private void createProduct(
            String sku,
            String name,
            String description,
            String price,
            int stock,
            int reorderLevel,
            Supplier supplier) {
        Product product = new Product();
        product.setSku(sku);
        product.setName(name);
        product.setDescription(description);
        product.setUnitPrice(new BigDecimal(price));
        product.setStockQuantity(stock);
        product.setReorderLevel(reorderLevel);
        product.setSupplier(supplier);
        productRepository.save(product);
    }
}

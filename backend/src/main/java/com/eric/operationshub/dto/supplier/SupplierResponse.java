package com.eric.operationshub.dto.supplier;

import java.time.Instant;

public record SupplierResponse(
        Long id,
        String name,
        String email,
        String phone,
        String address,
        boolean active,
        Instant createdAt,
        Instant updatedAt
) {}

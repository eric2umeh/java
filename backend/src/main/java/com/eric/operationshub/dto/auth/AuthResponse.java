package com.eric.operationshub.dto.auth;

import com.eric.operationshub.enums.Role;

public record AuthResponse(
        String token,
        String email,
        String fullName,
        Role role
) {}

package com.examly.springapp.model;

import com.fasterxml.jackson.annotation.JsonCreator;

public enum Role {
    SALE_REP,
    ADMIN,
    ANALYST;

    // This ensures only valid roles are accepted when deserializing from JSON
    @JsonCreator
    public static Role fromString(String value) {
        for (Role role : Role.values()) {
            if (role.name().equalsIgnoreCase(value)) {
                return role;
            }
        }
        throw new IllegalArgumentException("Invalid role: " + value + ". Allowed roles are SALE_REP, ADMIN, ANALYST.");
    }
}

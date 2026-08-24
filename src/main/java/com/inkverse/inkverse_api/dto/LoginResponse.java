package com.inkverse.inkverse_api.dto;

public class LoginResponse {

    private String token;
    private String message;
    private Long userId;
    private String email;
    private String role;

    public LoginResponse(
            String token,
            String message,
            Long userId,
            String email,
            String role
    ) {
        this.token = token;
        this.message = message;
        this.userId = userId;
        this.email = email;
        this.role = role;
    }

    public String getToken() {
        return token;
    }

    public String getMessage() {
        return message;
    }

    public Long getUserId() {
        return userId;
    }

    public String getEmail() {
        return email;
    }

    public String getRole() {
        return role;
    }
}
package com.inventra.inventra.controller

import com.inventra.inventra.dto.ApiResponse
import com.inventra.inventra.dto.LoginRequest
import com.inventra.inventra.dto.LoginResponse
import com.inventra.inventra.dto.RegisterRequest
import com.inventra.inventra.dto.UserDto
import com.inventra.inventra.security.JwtTokenProvider
import com.inventra.inventra.service.UserService
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/auth")
class AuthController(
    private val jwtTokenProvider: JwtTokenProvider,
    private val userService: UserService
) {

    @PostMapping("/register")
    fun register(@Valid @RequestBody registerRequest: RegisterRequest): ResponseEntity<ApiResponse<UserDto>> {
        return try {
            val user = userService.registerUser(registerRequest)
            ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse(
                success = true,
                message = "User registered successfully",
                data = user
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = "Registration failed: ${e.message}",
                data = null
            ))
        }
    }

    @PostMapping("/login")
    fun login(@Valid @RequestBody loginRequest: LoginRequest): ResponseEntity<ApiResponse<LoginResponse>> {
        return try {
            // Authenticate user with password
            val user = userService.authenticateUser(loginRequest.email, loginRequest.password)
            
            // Update last login timestamp
            userService.updateLastLogin(user.email)
            
            // Generate JWT token
            val token = jwtTokenProvider.generateToken(user.email)
            
            val response = LoginResponse(
                token = token,
                email = user.email,
                username = user.username,
                role = user.role.name,
                message = "Login successful"
            )
            
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Authentication successful",
                data = response
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = "Authentication failed: ${e.message}",
                data = null
            ))
        }
    }

    @GetMapping("/validate")
    fun validateToken(@RequestHeader("Authorization") authHeader: String): ResponseEntity<ApiResponse<Map<String, String>>> {
        return try {
            val token = authHeader.substring(7)
            val isValid = jwtTokenProvider.validateToken(token)
            
            if (isValid) {
                val email = jwtTokenProvider.getEmailFromToken(token)
                val user = userService.getUserByEmail(email)
                
                ResponseEntity.ok(ApiResponse(
                    success = true,
                    message = "Token is valid",
                    data = mapOf(
                        "email" to user.email,
                        "username" to user.username,
                        "role" to user.role
                    )
                ))
            } else {
                ResponseEntity.badRequest().body(ApiResponse(
                    success = false,
                    message = "Invalid token",
                    data = null
                ))
            }
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = "Token validation failed: ${e.message}",
                data = null
            ))
        }
    }

    @GetMapping("/me")
    fun getCurrentUser(@RequestHeader("Authorization") authHeader: String): ResponseEntity<ApiResponse<UserDto>> {
        return try {
            val token = authHeader.substring(7)
            val email = jwtTokenProvider.getEmailFromToken(token)
            val user = userService.getUserByEmail(email)
            
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "User retrieved successfully",
                data = user
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = "Failed to retrieve user: ${e.message}",
                data = null
            ))
        }
    }
}

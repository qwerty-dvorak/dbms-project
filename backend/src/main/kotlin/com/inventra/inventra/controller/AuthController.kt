package com.inventra.inventra.controller

import com.inventra.inventra.dto.ApiResponse
import com.inventra.inventra.dto.LoginRequest
import com.inventra.inventra.dto.LoginResponse
import com.inventra.inventra.security.JwtTokenProvider
import com.inventra.inventra.service.PartyService
import jakarta.validation.Valid
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/auth")
class AuthController(
    private val jwtTokenProvider: JwtTokenProvider,
    private val partyService: PartyService
) {

    @PostMapping("/login")
    fun login(@Valid @RequestBody loginRequest: LoginRequest): ResponseEntity<ApiResponse<LoginResponse>> {
        return try {
            // Check if party exists with this email
            val party = partyService.getPartyByEmail(loginRequest.email)
            
            // Generate JWT token
            val token = jwtTokenProvider.generateToken(loginRequest.email)
            
            val response = LoginResponse(
                token = token,
                email = party.email,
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
                ResponseEntity.ok(ApiResponse(
                    success = true,
                    message = "Token is valid",
                    data = mapOf("email" to email)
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
}

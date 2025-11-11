package com.inventra.inventra.dto

import jakarta.validation.constraints.NotBlank

data class CompanyDto(
    val id: Long? = null,
    @field:NotBlank(message = "Company name is required")
    val name: String,
    val address: String? = null
)

data class WarehouseDto(
    val id: Long? = null,
    @field:NotBlank(message = "Warehouse name is required")
    val name: String,
    val location: String? = null,
    val capacity: String? = null,
    val companyId: Long
)

data class PartyDto(
    val id: Long? = null,
    @field:NotBlank(message = "Party name is required")
    val name: String,
    @field:NotBlank(message = "Email is required")
    val email: String,
    val phone: String? = null,
    val address: String? = null,
    val partyType: String
)

data class ProductDto(
    val id: Long? = null,
    @field:NotBlank(message = "SKU is required")
    val sku: String,
    @field:NotBlank(message = "Product name is required")
    val name: String,
    val description: String? = null,
    val unitPrice: String,
    val unitOfMeasure: String? = null,
    val reorderLevel: Int = 0
)

data class InventoryDto(
    val productId: Long,
    val warehouseId: Long,
    val quantity: Int,
    val productName: String? = null,
    val warehouseName: String? = null
)

data class TransactionDto(
    val id: Long? = null,
    val transactionType: String,
    val transactionDate: String,
    val partyId: Long,
    val totalAmount: String,
    val status: String = "pending",
    val notes: String? = null,
    val items: List<TransactionItemDto> = emptyList()
)

data class TransactionItemDto(
    val id: Long? = null,
    val productId: Long,
    val quantity: Int,
    val unitPrice: String
)

data class InventoryMovementDto(
    val id: Long? = null,
    val productId: Long,
    val warehouseId: Long,
    val transactionId: Long? = null,
    val movementType: String,
    val quantity: Int,
    val notes: String? = null
)

data class LoginRequest(
    @field:NotBlank(message = "Email is required")
    val email: String,
    @field:NotBlank(message = "Password is required")
    val password: String
)

data class RegisterRequest(
    @field:NotBlank(message = "Username is required")
    val username: String,
    @field:NotBlank(message = "Email is required")
    val email: String,
    @field:NotBlank(message = "Password is required")
    val password: String,
    val firstName: String? = null,
    val lastName: String? = null,
    val role: String? = "USER"
)

data class LoginResponse(
    val token: String,
    val email: String,
    val username: String,
    val role: String,
    val message: String = "Login successful"
)

data class UserDto(
    val id: Long? = null,
    val username: String,
    val email: String,
    val firstName: String? = null,
    val lastName: String? = null,
    val role: String,
    val enabled: Boolean = true,
    val accountNonExpired: Boolean = true,
    val accountNonLocked: Boolean = true,
    val credentialsNonExpired: Boolean = true,
    val createdAt: String? = null,
    val updatedAt: String? = null,
    val lastLogin: String? = null
)

data class UpdatePasswordRequest(
    @field:NotBlank(message = "Current password is required")
    val currentPassword: String,
    @field:NotBlank(message = "New password is required")
    val newPassword: String
)

data class ApiResponse<T>(
    val success: Boolean,
    val message: String,
    val data: T? = null
)

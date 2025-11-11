package com.inventra.inventra.controller

import com.inventra.inventra.dto.ApiResponse
import com.inventra.inventra.dto.UpdatePasswordRequest
import com.inventra.inventra.dto.UserDto
import com.inventra.inventra.service.UserService
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.access.prepost.PreAuthorize
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/users")
class UserController(private val userService: UserService) {

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    fun getAllUsers(): ResponseEntity<ApiResponse<List<UserDto>>> {
        val users = userService.getAllUsers()
        return ResponseEntity.ok(ApiResponse(
            success = true,
            message = "Users retrieved successfully",
            data = users
        ))
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or #id == authentication.principal.id")
    fun getUserById(@PathVariable id: Long): ResponseEntity<ApiResponse<UserDto>> {
        return try {
            val user = userService.getUserById(id)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "User retrieved successfully",
                data = user
            ))
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiResponse(
                success = false,
                message = e.message ?: "User not found",
                data = null
            ))
        }
    }

    @GetMapping("/email/{email}")
    @PreAuthorize("hasRole('ADMIN')")
    fun getUserByEmail(@PathVariable email: String): ResponseEntity<ApiResponse<UserDto>> {
        return try {
            val user = userService.getUserByEmail(email)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "User retrieved successfully",
                data = user
            ))
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiResponse(
                success = false,
                message = e.message ?: "User not found",
                data = null
            ))
        }
    }

    @GetMapping("/username/{username}")
    @PreAuthorize("hasRole('ADMIN')")
    fun getUserByUsername(@PathVariable username: String): ResponseEntity<ApiResponse<UserDto>> {
        return try {
            val user = userService.getUserByUsername(username)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "User retrieved successfully",
                data = user
            ))
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiResponse(
                success = false,
                message = e.message ?: "User not found",
                data = null
            ))
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or #id == authentication.principal.id")
    fun updateUser(@PathVariable id: Long, @Valid @RequestBody dto: UserDto): ResponseEntity<ApiResponse<UserDto>> {
        return try {
            val updated = userService.updateUser(id, dto)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "User updated successfully",
                data = updated
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Failed to update user",
                data = null
            ))
        }
    }

    @PutMapping("/{id}/password")
    @PreAuthorize("#id == authentication.principal.id")
    fun updatePassword(
        @PathVariable id: Long,
        @Valid @RequestBody request: UpdatePasswordRequest
    ): ResponseEntity<ApiResponse<UserDto>> {
        return try {
            val updated = userService.updatePassword(id, request)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Password updated successfully",
                data = updated
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Failed to update password",
                data = null
            ))
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    fun deleteUser(@PathVariable id: Long): ResponseEntity<ApiResponse<Nothing>> {
        return try {
            userService.deleteUser(id)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "User deleted successfully",
                data = null
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Failed to delete user",
                data = null
            ))
        }
    }

    @GetMapping("/role/{role}")
    @PreAuthorize("hasRole('ADMIN')")
    fun getUsersByRole(@PathVariable role: String): ResponseEntity<ApiResponse<List<UserDto>>> {
        return try {
            val users = userService.getUsersByRole(role)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Users retrieved successfully",
                data = users
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Invalid role",
                data = null
            ))
        }
    }
}

package com.inventra.inventra.entity

import jakarta.persistence.*
import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Size
import java.time.LocalDateTime

enum class UserRole {
    ADMIN, MANAGER, USER
}

@Entity
@Table(name = "users")
data class User(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long? = null,

    @Column(nullable = false, unique = true, length = 50)
    @NotBlank(message = "Username is required")
    @Size(min = 3, max = 50, message = "Username must be between 3 and 50 characters")
    val username: String,

    @Column(nullable = false, unique = true)
    @Email(message = "Invalid email format")
    @NotBlank(message = "Email is required")
    val email: String,

    @Column(name = "password_hash", nullable = false)
    @NotBlank(message = "Password is required")
    val passwordHash: String,

    @Column(name = "first_name", length = 100)
    val firstName: String? = null,

    @Column(name = "last_name", length = 100)
    val lastName: String? = null,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, columnDefinition = "user_role_enum")
    val role: UserRole = UserRole.USER,

    @Column(nullable = false)
    val enabled: Boolean = true,

    @Column(name = "account_non_expired", nullable = false)
    val accountNonExpired: Boolean = true,

    @Column(name = "account_non_locked", nullable = false)
    val accountNonLocked: Boolean = true,

    @Column(name = "credentials_non_expired", nullable = false)
    val credentialsNonExpired: Boolean = true,

    @Column(name = "created_at", nullable = false, updatable = false)
    val createdAt: LocalDateTime = LocalDateTime.now(),

    @Column(name = "updated_at", nullable = false)
    val updatedAt: LocalDateTime = LocalDateTime.now(),

    @Column(name = "last_login")
    var lastLogin: LocalDateTime? = null
)

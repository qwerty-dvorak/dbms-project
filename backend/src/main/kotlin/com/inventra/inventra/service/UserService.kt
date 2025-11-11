package com.inventra.inventra.service

import com.inventra.inventra.dto.UserDto
import com.inventra.inventra.dto.RegisterRequest
import com.inventra.inventra.dto.UpdatePasswordRequest
import com.inventra.inventra.entity.User
import com.inventra.inventra.entity.UserRole
import com.inventra.inventra.repository.UserRepository
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDateTime

@Service
class UserService(
    private val userRepository: UserRepository,
    private val passwordEncoder: PasswordEncoder
) {

    fun getAllUsers(): List<UserDto> {
        return userRepository.findAll().map { it.toDto() }
    }

    fun getUserById(id: Long): UserDto {
        val user = userRepository.findById(id)
            .orElseThrow { RuntimeException("User not found with id: $id") }
        return user.toDto()
    }

    fun getUserByEmail(email: String): UserDto {
        val user = userRepository.findByEmail(email)
            .orElseThrow { RuntimeException("User not found with email: $email") }
        return user.toDto()
    }

    fun getUserByUsername(username: String): UserDto {
        val user = userRepository.findByUsername(username)
            .orElseThrow { RuntimeException("User not found with username: $username") }
        return user.toDto()
    }

    @Transactional
    fun registerUser(request: RegisterRequest): UserDto {
        // Check if email already exists
        if (userRepository.existsByEmail(request.email)) {
            throw RuntimeException("Email already registered: ${request.email}")
        }

        // Check if username already exists
        if (userRepository.existsByUsername(request.username)) {
            throw RuntimeException("Username already taken: ${request.username}")
        }

        // Create new user with encoded password
        val user = User(
            username = request.username,
            email = request.email,
            passwordHash = passwordEncoder.encode(request.password),
            firstName = request.firstName,
            lastName = request.lastName,
            role = UserRole.valueOf(request.role ?: "USER"),
            enabled = true
        )

        val savedUser = userRepository.save(user)
        return savedUser.toDto()
    }

    @Transactional
    fun updateUser(id: Long, dto: UserDto): UserDto {
        val existing = userRepository.findById(id)
            .orElseThrow { RuntimeException("User not found with id: $id") }

        // Check if email is being changed and if it's already taken
        if (dto.email != existing.email && userRepository.existsByEmail(dto.email)) {
            throw RuntimeException("Email already in use: ${dto.email}")
        }

        // Check if username is being changed and if it's already taken
        if (dto.username != existing.username && userRepository.existsByUsername(dto.username)) {
            throw RuntimeException("Username already taken: ${dto.username}")
        }

        val updated = existing.copy(
            username = dto.username,
            email = dto.email,
            firstName = dto.firstName,
            lastName = dto.lastName,
            role = UserRole.valueOf(dto.role),
            enabled = dto.enabled,
            updatedAt = LocalDateTime.now()
        )

        return userRepository.save(updated).toDto()
    }

    @Transactional
    fun updatePassword(id: Long, request: UpdatePasswordRequest): UserDto {
        val user = userRepository.findById(id)
            .orElseThrow { RuntimeException("User not found with id: $id") }

        // Verify current password
        if (!passwordEncoder.matches(request.currentPassword, user.passwordHash)) {
            throw RuntimeException("Current password is incorrect")
        }

        // Update password
        val updated = user.copy(
            passwordHash = passwordEncoder.encode(request.newPassword),
            updatedAt = LocalDateTime.now()
        )

        return userRepository.save(updated).toDto()
    }

    @Transactional
    fun deleteUser(id: Long) {
        if (!userRepository.existsById(id)) {
            throw RuntimeException("User not found with id: $id")
        }
        userRepository.deleteById(id)
    }

    @Transactional
    fun updateLastLogin(email: String) {
        val user = userRepository.findByEmail(email)
            .orElseThrow { RuntimeException("User not found with email: $email") }
        
        val updated = user.copy(lastLogin = LocalDateTime.now())
        userRepository.save(updated)
    }

    fun authenticateUser(email: String, password: String): User {
        val user = userRepository.findByEmail(email)
            .orElseThrow { RuntimeException("Invalid email or password") }

        if (!user.enabled) {
            throw RuntimeException("Account is disabled")
        }

        if (!passwordEncoder.matches(password, user.passwordHash)) {
            throw RuntimeException("Invalid email or password")
        }

        return user
    }

    fun getUsersByRole(role: String): List<UserDto> {
        return userRepository.findByRole(UserRole.valueOf(role)).map { it.toDto() }
    }

    private fun User.toDto() = UserDto(
        id = id,
        username = username,
        email = email,
        firstName = firstName,
        lastName = lastName,
        role = role.name,
        enabled = enabled,
        accountNonExpired = accountNonExpired,
        accountNonLocked = accountNonLocked,
        credentialsNonExpired = credentialsNonExpired,
        createdAt = createdAt.toString(),
        updatedAt = updatedAt.toString(),
        lastLogin = lastLogin?.toString()
    )
}

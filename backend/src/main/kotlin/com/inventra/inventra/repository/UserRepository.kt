package com.inventra.inventra.repository

import com.inventra.inventra.entity.User
import com.inventra.inventra.entity.UserRole
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.Optional

@Repository
interface UserRepository : JpaRepository<User, Long> {
    fun findByEmail(email: String): Optional<User>
    fun findByUsername(username: String): Optional<User>
    fun findByRole(role: UserRole): List<User>
    fun existsByEmail(email: String): Boolean
    fun existsByUsername(username: String): Boolean
}

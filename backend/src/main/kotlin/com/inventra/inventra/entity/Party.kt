package com.inventra.inventra.entity

import jakarta.persistence.*
import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import java.time.LocalDateTime

enum class PartyType {
    customer, supplier, both
}

@Entity
@Table(name = "parties")
data class Party(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long? = null,

    @Column(nullable = false)
    @NotBlank(message = "Party name is required")
    val name: String,

    @Column(nullable = false, unique = true)
    @Email(message = "Invalid email format")
    @NotBlank(message = "Email is required")
    val email: String,

    @Column(length = 20)
    val phone: String? = null,

    @Column(columnDefinition = "TEXT")
    val address: String? = null,

    @Enumerated(EnumType.STRING)
    @Column(name = "party_type", nullable = false, columnDefinition = "party_type_enum")
    val partyType: PartyType,

    @Column(name = "created_at", nullable = false, updatable = false)
    val createdAt: LocalDateTime = LocalDateTime.now()
)

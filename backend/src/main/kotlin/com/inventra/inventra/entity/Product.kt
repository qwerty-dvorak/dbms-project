package com.inventra.inventra.entity

import jakarta.persistence.*
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.PositiveOrZero
import java.math.BigDecimal
import java.time.LocalDateTime

@Entity
@Table(name = "products")
data class Product(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long? = null,

    @Column(nullable = false, unique = true, length = 100)
    @NotBlank(message = "SKU is required")
    val sku: String,

    @Column(nullable = false)
    @NotBlank(message = "Product name is required")
    val name: String,

    @Column(columnDefinition = "TEXT")
    val description: String? = null,

    @Column(name = "unit_price", nullable = false, precision = 10, scale = 2)
    @PositiveOrZero(message = "Unit price must be non-negative")
    val unitPrice: BigDecimal,

    @Column(name = "unit_of_measure", length = 50)
    val unitOfMeasure: String? = null,

    @Column(name = "reorder_level")
    @PositiveOrZero(message = "Reorder level must be non-negative")
    val reorderLevel: Int = 0,

    @Column(name = "created_at", nullable = false, updatable = false)
    val createdAt: LocalDateTime = LocalDateTime.now()
)

package com.inventra.inventra.entity

import jakarta.persistence.*
import jakarta.validation.constraints.Positive
import jakarta.validation.constraints.PositiveOrZero
import java.math.BigDecimal

@Entity
@Table(name = "transaction_items")
data class TransactionItem(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "transaction_id", nullable = false)
    val transaction: Transaction,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    val product: Product,

    @Column(nullable = false)
    @Positive(message = "Quantity must be positive")
    val quantity: Int,

    @Column(name = "unit_price", nullable = false, precision = 10, scale = 2)
    @PositiveOrZero(message = "Unit price must be non-negative")
    val unitPrice: BigDecimal,

    @Column(name = "line_total", precision = 12, scale = 2, insertable = false, updatable = false)
    val lineTotal: BigDecimal? = null
)

package com.inventra.inventra.entity

import jakarta.persistence.*
import jakarta.validation.constraints.PositiveOrZero
import java.math.BigDecimal
import java.time.LocalDate
import java.time.LocalDateTime

enum class TransactionType {
    sale, purchase, `return`, adjustment
}

enum class TransactionStatus {
    pending, completed, cancelled
}

@Entity
@Table(name = "transactions")
data class Transaction(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long? = null,

    @Enumerated(EnumType.STRING)
    @Column(name = "transaction_type", nullable = false, columnDefinition = "transaction_type_enum")
    val transactionType: TransactionType,

    @Column(name = "transaction_date", nullable = false)
    val transactionDate: LocalDate,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "party_id", nullable = false)
    val party: Party,

    @Column(name = "total_amount", nullable = false, precision = 12, scale = 2)
    @PositiveOrZero(message = "Total amount must be non-negative")
    val totalAmount: BigDecimal = BigDecimal.ZERO,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, columnDefinition = "transaction_status_enum")
    val status: TransactionStatus = TransactionStatus.pending,

    @Column(columnDefinition = "TEXT")
    val notes: String? = null,

    @Column(name = "created_at", nullable = false, updatable = false)
    val createdAt: LocalDateTime = LocalDateTime.now(),

    @OneToMany(mappedBy = "transaction", cascade = [CascadeType.ALL], orphanRemoval = true)
    val items: List<TransactionItem> = emptyList()
)

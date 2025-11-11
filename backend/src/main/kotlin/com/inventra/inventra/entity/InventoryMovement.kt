package com.inventra.inventra.entity

import jakarta.persistence.*
import java.time.LocalDateTime

enum class MovementType {
    `in`, out, transfer, adjustment
}

@Entity
@Table(name = "inventory_movements")
data class InventoryMovement(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    val product: Product,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "warehouse_id", nullable = false)
    val warehouse: Warehouse,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "trans_id")
    val transaction: Transaction? = null,

    @Enumerated(EnumType.STRING)
    @Column(name = "movement_type", nullable = false, columnDefinition = "movement_type_enum")
    val movementType: MovementType,

    @Column(nullable = false)
    val quantity: Int,

    @Column(name = "movement_date", nullable = false)
    val movementDate: LocalDateTime = LocalDateTime.now(),

    @Column(columnDefinition = "TEXT")
    val notes: String? = null
)

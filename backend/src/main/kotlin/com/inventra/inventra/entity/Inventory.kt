package com.inventra.inventra.entity

import jakarta.persistence.*
import jakarta.validation.constraints.PositiveOrZero
import java.io.Serializable
import java.time.LocalDateTime

@Embeddable
data class InventoryId(
    @Column(name = "product_id")
    val productId: Long = 0,
    
    @Column(name = "warehouse_id")
    val warehouseId: Long = 0
) : Serializable

@Entity
@Table(name = "inventory")
data class Inventory(
    @EmbeddedId
    val id: InventoryId,

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("productId")
    @JoinColumn(name = "product_id")
    val product: Product,

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("warehouseId")
    @JoinColumn(name = "warehouse_id")
    val warehouse: Warehouse,

    @Column(nullable = false)
    @PositiveOrZero(message = "Quantity must be non-negative")
    val quantity: Int = 0,

    @Column(name = "last_updated", nullable = false)
    val lastUpdated: LocalDateTime = LocalDateTime.now()
)

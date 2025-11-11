package com.inventra.inventra.repository

import com.inventra.inventra.entity.InventoryMovement
import com.inventra.inventra.entity.MovementType
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.time.LocalDateTime

@Repository
interface InventoryMovementRepository : JpaRepository<InventoryMovement, Long> {
    fun findByProductId(productId: Long): List<InventoryMovement>
    fun findByWarehouseId(warehouseId: Long): List<InventoryMovement>
    fun findByTransactionId(transactionId: Long): List<InventoryMovement>
    fun findByMovementType(movementType: MovementType): List<InventoryMovement>
    fun findByMovementDateBetween(startDate: LocalDateTime, endDate: LocalDateTime): List<InventoryMovement>
}

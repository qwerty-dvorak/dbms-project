package com.inventra.inventra.repository

import com.inventra.inventra.entity.Inventory
import com.inventra.inventra.entity.InventoryId
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.stereotype.Repository

@Repository
interface InventoryRepository : JpaRepository<Inventory, InventoryId> {
    fun findByIdProductId(productId: Long): List<Inventory>
    fun findByIdWarehouseId(warehouseId: Long): List<Inventory>
    
    @Query("SELECT i FROM Inventory i WHERE i.quantity < (SELECT p.reorderLevel FROM Product p WHERE p.id = i.id.productId)")
    fun findLowStockItems(): List<Inventory>
}

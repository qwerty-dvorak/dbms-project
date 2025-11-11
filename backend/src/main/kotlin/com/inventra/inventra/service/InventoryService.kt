package com.inventra.inventra.service

import com.inventra.inventra.dto.InventoryDto
import com.inventra.inventra.entity.Inventory
import com.inventra.inventra.entity.InventoryId
import com.inventra.inventra.repository.InventoryRepository
import com.inventra.inventra.repository.ProductRepository
import com.inventra.inventra.repository.WarehouseRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

@Service
class InventoryService(
    private val inventoryRepository: InventoryRepository,
    private val productRepository: ProductRepository,
    private val warehouseRepository: WarehouseRepository
) {

    fun getAllInventory(): List<InventoryDto> {
        return inventoryRepository.findAll().map { it.toDto() }
    }

    fun getInventoryByProduct(productId: Long): List<InventoryDto> {
        return inventoryRepository.findByIdProductId(productId).map { it.toDto() }
    }

    fun getInventoryByWarehouse(warehouseId: Long): List<InventoryDto> {
        return inventoryRepository.findByIdWarehouseId(warehouseId).map { it.toDto() }
    }

    fun getLowStockItems(): List<InventoryDto> {
        return inventoryRepository.findLowStockItems().map { it.toDto() }
    }

    @Transactional
    fun updateInventory(dto: InventoryDto): InventoryDto {
        val product = productRepository.findById(dto.productId)
            .orElseThrow { RuntimeException("Product not found with id: ${dto.productId}") }
        
        val warehouse = warehouseRepository.findById(dto.warehouseId)
            .orElseThrow { RuntimeException("Warehouse not found with id: ${dto.warehouseId}") }

        val inventoryId = InventoryId(dto.productId, dto.warehouseId)
        
        val inventory = inventoryRepository.findById(inventoryId)
            .map { it.copy(quantity = dto.quantity) }
            .orElse(Inventory(
                id = inventoryId,
                product = product,
                warehouse = warehouse,
                quantity = dto.quantity
            ))

        return inventoryRepository.save(inventory).toDto()
    }

    private fun Inventory.toDto() = InventoryDto(
        productId = id.productId,
        warehouseId = id.warehouseId,
        quantity = quantity,
        productName = product.name,
        warehouseName = warehouse.name
    )
}

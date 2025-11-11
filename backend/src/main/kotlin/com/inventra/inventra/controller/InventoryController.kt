package com.inventra.inventra.controller

import com.inventra.inventra.dto.ApiResponse
import com.inventra.inventra.dto.InventoryDto
import com.inventra.inventra.service.InventoryService
import jakarta.validation.Valid
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/inventory")
class InventoryController(private val inventoryService: InventoryService) {

    @GetMapping
    fun getAllInventory(): ResponseEntity<ApiResponse<List<InventoryDto>>> {
        val inventory = inventoryService.getAllInventory()
        return ResponseEntity.ok(ApiResponse(
            success = true,
            message = "Inventory retrieved successfully",
            data = inventory
        ))
    }

    @GetMapping("/product/{productId}")
    fun getInventoryByProduct(@PathVariable productId: Long): ResponseEntity<ApiResponse<List<InventoryDto>>> {
        val inventory = inventoryService.getInventoryByProduct(productId)
        return ResponseEntity.ok(ApiResponse(
            success = true,
            message = "Inventory retrieved successfully",
            data = inventory
        ))
    }

    @GetMapping("/warehouse/{warehouseId}")
    fun getInventoryByWarehouse(@PathVariable warehouseId: Long): ResponseEntity<ApiResponse<List<InventoryDto>>> {
        val inventory = inventoryService.getInventoryByWarehouse(warehouseId)
        return ResponseEntity.ok(ApiResponse(
            success = true,
            message = "Inventory retrieved successfully",
            data = inventory
        ))
    }

    @GetMapping("/low-stock")
    fun getLowStockItems(): ResponseEntity<ApiResponse<List<InventoryDto>>> {
        val inventory = inventoryService.getLowStockItems()
        return ResponseEntity.ok(ApiResponse(
            success = true,
            message = "Low stock items retrieved successfully",
            data = inventory
        ))
    }

    @PutMapping
    fun updateInventory(@Valid @RequestBody dto: InventoryDto): ResponseEntity<ApiResponse<InventoryDto>> {
        return try {
            val updated = inventoryService.updateInventory(dto)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Inventory updated successfully",
                data = updated
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Failed to update inventory",
                data = null
            ))
        }
    }
}

package com.inventra.inventra.controller

import com.inventra.inventra.dto.ApiResponse
import com.inventra.inventra.dto.WarehouseDto
import com.inventra.inventra.service.WarehouseService
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/warehouses")
class WarehouseController(private val warehouseService: WarehouseService) {

    @GetMapping
    fun getAllWarehouses(): ResponseEntity<ApiResponse<List<WarehouseDto>>> {
        val warehouses = warehouseService.getAllWarehouses()
        return ResponseEntity.ok(ApiResponse(
            success = true,
            message = "Warehouses retrieved successfully",
            data = warehouses
        ))
    }

    @GetMapping("/{id}")
    fun getWarehouseById(@PathVariable id: Long): ResponseEntity<ApiResponse<WarehouseDto>> {
        return try {
            val warehouse = warehouseService.getWarehouseById(id)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Warehouse retrieved successfully",
                data = warehouse
            ))
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiResponse(
                success = false,
                message = e.message ?: "Warehouse not found",
                data = null
            ))
        }
    }

    @GetMapping("/company/{companyId}")
    fun getWarehousesByCompany(@PathVariable companyId: Long): ResponseEntity<ApiResponse<List<WarehouseDto>>> {
        val warehouses = warehouseService.getWarehousesByCompany(companyId)
        return ResponseEntity.ok(ApiResponse(
            success = true,
            message = "Warehouses retrieved successfully",
            data = warehouses
        ))
    }

    @PostMapping
    fun createWarehouse(@Valid @RequestBody dto: WarehouseDto): ResponseEntity<ApiResponse<WarehouseDto>> {
        return try {
            val created = warehouseService.createWarehouse(dto)
            ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse(
                success = true,
                message = "Warehouse created successfully",
                data = created
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Failed to create warehouse",
                data = null
            ))
        }
    }

    @PutMapping("/{id}")
    fun updateWarehouse(@PathVariable id: Long, @Valid @RequestBody dto: WarehouseDto): ResponseEntity<ApiResponse<WarehouseDto>> {
        return try {
            val updated = warehouseService.updateWarehouse(id, dto)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Warehouse updated successfully",
                data = updated
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Failed to update warehouse",
                data = null
            ))
        }
    }

    @DeleteMapping("/{id}")
    fun deleteWarehouse(@PathVariable id: Long): ResponseEntity<ApiResponse<Nothing>> {
        return try {
            warehouseService.deleteWarehouse(id)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Warehouse deleted successfully",
                data = null
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Failed to delete warehouse",
                data = null
            ))
        }
    }
}

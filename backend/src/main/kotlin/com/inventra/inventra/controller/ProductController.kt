package com.inventra.inventra.controller

import com.inventra.inventra.dto.ApiResponse
import com.inventra.inventra.dto.ProductDto
import com.inventra.inventra.service.ProductService
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/products")
class ProductController(private val productService: ProductService) {

    @GetMapping
    fun getAllProducts(): ResponseEntity<ApiResponse<List<ProductDto>>> {
        val products = productService.getAllProducts()
        return ResponseEntity.ok(ApiResponse(
            success = true,
            message = "Products retrieved successfully",
            data = products
        ))
    }

    @GetMapping("/{id}")
    fun getProductById(@PathVariable id: Long): ResponseEntity<ApiResponse<ProductDto>> {
        return try {
            val product = productService.getProductById(id)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Product retrieved successfully",
                data = product
            ))
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiResponse(
                success = false,
                message = e.message ?: "Product not found",
                data = null
            ))
        }
    }

    @GetMapping("/sku/{sku}")
    fun getProductBySku(@PathVariable sku: String): ResponseEntity<ApiResponse<ProductDto>> {
        return try {
            val product = productService.getProductBySku(sku)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Product retrieved successfully",
                data = product
            ))
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiResponse(
                success = false,
                message = e.message ?: "Product not found",
                data = null
            ))
        }
    }

    @PostMapping
    fun createProduct(@Valid @RequestBody dto: ProductDto): ResponseEntity<ApiResponse<ProductDto>> {
        return try {
            val created = productService.createProduct(dto)
            ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse(
                success = true,
                message = "Product created successfully",
                data = created
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Failed to create product",
                data = null
            ))
        }
    }

    @PutMapping("/{id}")
    fun updateProduct(@PathVariable id: Long, @Valid @RequestBody dto: ProductDto): ResponseEntity<ApiResponse<ProductDto>> {
        return try {
            val updated = productService.updateProduct(id, dto)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Product updated successfully",
                data = updated
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Failed to update product",
                data = null
            ))
        }
    }

    @DeleteMapping("/{id}")
    fun deleteProduct(@PathVariable id: Long): ResponseEntity<ApiResponse<Nothing>> {
        return try {
            productService.deleteProduct(id)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Product deleted successfully",
                data = null
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Failed to delete product",
                data = null
            ))
        }
    }

    @GetMapping("/search")
    fun searchProducts(@RequestParam name: String): ResponseEntity<ApiResponse<List<ProductDto>>> {
        val products = productService.searchProducts(name)
        return ResponseEntity.ok(ApiResponse(
            success = true,
            message = "Search completed successfully",
            data = products
        ))
    }
}

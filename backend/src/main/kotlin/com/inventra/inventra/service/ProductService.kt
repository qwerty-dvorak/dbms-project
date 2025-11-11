package com.inventra.inventra.service

import com.inventra.inventra.dto.ProductDto
import com.inventra.inventra.entity.Product
import com.inventra.inventra.repository.ProductRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.math.BigDecimal

@Service
class ProductService(private val productRepository: ProductRepository) {

    fun getAllProducts(): List<ProductDto> {
        return productRepository.findAll().map { it.toDto() }
    }

    fun getProductById(id: Long): ProductDto {
        val product = productRepository.findById(id)
            .orElseThrow { RuntimeException("Product not found with id: $id") }
        return product.toDto()
    }

    fun getProductBySku(sku: String): ProductDto {
        val product = productRepository.findBySku(sku)
            .orElseThrow { RuntimeException("Product not found with SKU: $sku") }
        return product.toDto()
    }

    @Transactional
    fun createProduct(dto: ProductDto): ProductDto {
        if (productRepository.findBySku(dto.sku).isPresent) {
            throw RuntimeException("Product with SKU ${dto.sku} already exists")
        }

        val product = Product(
            sku = dto.sku,
            name = dto.name,
            description = dto.description,
            unitPrice = BigDecimal(dto.unitPrice),
            unitOfMeasure = dto.unitOfMeasure,
            reorderLevel = dto.reorderLevel
        )
        return productRepository.save(product).toDto()
    }

    @Transactional
    fun updateProduct(id: Long, dto: ProductDto): ProductDto {
        val existing = productRepository.findById(id)
            .orElseThrow { RuntimeException("Product not found with id: $id") }

        val updated = existing.copy(
            sku = dto.sku,
            name = dto.name,
            description = dto.description,
            unitPrice = BigDecimal(dto.unitPrice),
            unitOfMeasure = dto.unitOfMeasure,
            reorderLevel = dto.reorderLevel
        )
        return productRepository.save(updated).toDto()
    }

    @Transactional
    fun deleteProduct(id: Long) {
        if (!productRepository.existsById(id)) {
            throw RuntimeException("Product not found with id: $id")
        }
        productRepository.deleteById(id)
    }

    fun searchProducts(name: String): List<ProductDto> {
        return productRepository.findByNameContainingIgnoreCase(name).map { it.toDto() }
    }

    private fun Product.toDto() = ProductDto(
        id = id,
        sku = sku,
        name = name,
        description = description,
        unitPrice = unitPrice.toString(),
        unitOfMeasure = unitOfMeasure,
        reorderLevel = reorderLevel
    )
}

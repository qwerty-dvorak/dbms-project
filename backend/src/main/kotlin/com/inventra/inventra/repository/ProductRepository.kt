package com.inventra.inventra.repository

import com.inventra.inventra.entity.Product
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.Optional

@Repository
interface ProductRepository : JpaRepository<Product, Long> {
    fun findBySku(sku: String): Optional<Product>
    fun findByNameContainingIgnoreCase(name: String): List<Product>
}

package com.inventra.inventra.repository

import com.inventra.inventra.entity.Warehouse
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository

@Repository
interface WarehouseRepository : JpaRepository<Warehouse, Long> {
    fun findByCompanyId(companyId: Long): List<Warehouse>
    fun findByNameContainingIgnoreCase(name: String): List<Warehouse>
}

package com.inventra.inventra.service

import com.inventra.inventra.dto.WarehouseDto
import com.inventra.inventra.entity.Warehouse
import com.inventra.inventra.repository.CompanyRepository
import com.inventra.inventra.repository.WarehouseRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.math.BigDecimal

@Service
class WarehouseService(
    private val warehouseRepository: WarehouseRepository,
    private val companyRepository: CompanyRepository
) {

    fun getAllWarehouses(): List<WarehouseDto> {
        return warehouseRepository.findAll().map { it.toDto() }
    }

    fun getWarehouseById(id: Long): WarehouseDto {
        val warehouse = warehouseRepository.findById(id)
            .orElseThrow { RuntimeException("Warehouse not found with id: $id") }
        return warehouse.toDto()
    }

    fun getWarehousesByCompany(companyId: Long): List<WarehouseDto> {
        return warehouseRepository.findByCompanyId(companyId).map { it.toDto() }
    }

    @Transactional
    fun createWarehouse(dto: WarehouseDto): WarehouseDto {
        val company = companyRepository.findById(dto.companyId)
            .orElseThrow { RuntimeException("Company not found with id: ${dto.companyId}") }

        val warehouse = Warehouse(
            name = dto.name,
            location = dto.location,
            capacity = dto.capacity?.let { BigDecimal(it) },
            company = company
        )
        return warehouseRepository.save(warehouse).toDto()
    }

    @Transactional
    fun updateWarehouse(id: Long, dto: WarehouseDto): WarehouseDto {
        val existing = warehouseRepository.findById(id)
            .orElseThrow { RuntimeException("Warehouse not found with id: $id") }

        val company = companyRepository.findById(dto.companyId)
            .orElseThrow { RuntimeException("Company not found with id: ${dto.companyId}") }

        val updated = existing.copy(
            name = dto.name,
            location = dto.location,
            capacity = dto.capacity?.let { BigDecimal(it) },
            company = company
        )
        return warehouseRepository.save(updated).toDto()
    }

    @Transactional
    fun deleteWarehouse(id: Long) {
        if (!warehouseRepository.existsById(id)) {
            throw RuntimeException("Warehouse not found with id: $id")
        }
        warehouseRepository.deleteById(id)
    }

    private fun Warehouse.toDto() = WarehouseDto(
        id = id,
        name = name,
        location = location,
        capacity = capacity?.toString(),
        companyId = company.id!!
    )
}

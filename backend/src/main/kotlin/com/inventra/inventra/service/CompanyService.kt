package com.inventra.inventra.service

import com.inventra.inventra.dto.CompanyDto
import com.inventra.inventra.entity.Company
import com.inventra.inventra.repository.CompanyRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

@Service
class CompanyService(private val companyRepository: CompanyRepository) {

    fun getAllCompanies(): List<CompanyDto> {
        return companyRepository.findAll().map { it.toDto() }
    }

    fun getCompanyById(id: Long): CompanyDto {
        val company = companyRepository.findById(id)
            .orElseThrow { RuntimeException("Company not found with id: $id") }
        return company.toDto()
    }

    @Transactional
    fun createCompany(dto: CompanyDto): CompanyDto {
        val company = Company(
            name = dto.name,
            address = dto.address
        )
        return companyRepository.save(company).toDto()
    }

    @Transactional
    fun updateCompany(id: Long, dto: CompanyDto): CompanyDto {
        val existing = companyRepository.findById(id)
            .orElseThrow { RuntimeException("Company not found with id: $id") }
        
        val updated = existing.copy(
            name = dto.name,
            address = dto.address
        )
        return companyRepository.save(updated).toDto()
    }

    @Transactional
    fun deleteCompany(id: Long) {
        if (!companyRepository.existsById(id)) {
            throw RuntimeException("Company not found with id: $id")
        }
        companyRepository.deleteById(id)
    }

    fun searchCompanies(name: String): List<CompanyDto> {
        return companyRepository.findByNameContainingIgnoreCase(name).map { it.toDto() }
    }

    private fun Company.toDto() = CompanyDto(
        id = id,
        name = name,
        address = address
    )
}

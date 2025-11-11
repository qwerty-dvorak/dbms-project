package com.inventra.inventra.controller

import com.inventra.inventra.dto.ApiResponse
import com.inventra.inventra.dto.CompanyDto
import com.inventra.inventra.service.CompanyService
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/companies")
class CompanyController(private val companyService: CompanyService) {

    @GetMapping
    fun getAllCompanies(): ResponseEntity<ApiResponse<List<CompanyDto>>> {
        val companies = companyService.getAllCompanies()
        return ResponseEntity.ok(ApiResponse(
            success = true,
            message = "Companies retrieved successfully",
            data = companies
        ))
    }

    @GetMapping("/{id}")
    fun getCompanyById(@PathVariable id: Long): ResponseEntity<ApiResponse<CompanyDto>> {
        return try {
            val company = companyService.getCompanyById(id)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Company retrieved successfully",
                data = company
            ))
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiResponse(
                success = false,
                message = e.message ?: "Company not found",
                data = null
            ))
        }
    }

    @PostMapping
    fun createCompany(@Valid @RequestBody dto: CompanyDto): ResponseEntity<ApiResponse<CompanyDto>> {
        return try {
            val created = companyService.createCompany(dto)
            ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse(
                success = true,
                message = "Company created successfully",
                data = created
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Failed to create company",
                data = null
            ))
        }
    }

    @PutMapping("/{id}")
    fun updateCompany(@PathVariable id: Long, @Valid @RequestBody dto: CompanyDto): ResponseEntity<ApiResponse<CompanyDto>> {
        return try {
            val updated = companyService.updateCompany(id, dto)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Company updated successfully",
                data = updated
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Failed to update company",
                data = null
            ))
        }
    }

    @DeleteMapping("/{id}")
    fun deleteCompany(@PathVariable id: Long): ResponseEntity<ApiResponse<Nothing>> {
        return try {
            companyService.deleteCompany(id)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Company deleted successfully",
                data = null
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Failed to delete company",
                data = null
            ))
        }
    }

    @GetMapping("/search")
    fun searchCompanies(@RequestParam name: String): ResponseEntity<ApiResponse<List<CompanyDto>>> {
        val companies = companyService.searchCompanies(name)
        return ResponseEntity.ok(ApiResponse(
            success = true,
            message = "Search completed successfully",
            data = companies
        ))
    }
}

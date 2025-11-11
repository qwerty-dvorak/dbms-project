package com.inventra.inventra.repository

import com.inventra.inventra.entity.Company
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository

@Repository
interface CompanyRepository : JpaRepository<Company, Long> {
    fun findByNameContainingIgnoreCase(name: String): List<Company>
}

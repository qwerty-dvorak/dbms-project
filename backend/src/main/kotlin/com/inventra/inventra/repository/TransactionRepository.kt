package com.inventra.inventra.repository

import com.inventra.inventra.entity.Transaction
import com.inventra.inventra.entity.TransactionStatus
import com.inventra.inventra.entity.TransactionType
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.time.LocalDate

@Repository
interface TransactionRepository : JpaRepository<Transaction, Long> {
    fun findByPartyId(partyId: Long): List<Transaction>
    fun findByTransactionType(transactionType: TransactionType): List<Transaction>
    fun findByStatus(status: TransactionStatus): List<Transaction>
    fun findByTransactionDateBetween(startDate: LocalDate, endDate: LocalDate): List<Transaction>
}

package com.inventra.inventra.repository

import com.inventra.inventra.entity.TransactionItem
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository

@Repository
interface TransactionItemRepository : JpaRepository<TransactionItem, Long> {
    fun findByTransactionId(transactionId: Long): List<TransactionItem>
    fun findByProductId(productId: Long): List<TransactionItem>
}

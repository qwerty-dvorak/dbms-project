package com.inventra.inventra.repository

import com.inventra.inventra.entity.Party
import com.inventra.inventra.entity.PartyType
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.Optional

@Repository
interface PartyRepository : JpaRepository<Party, Long> {
    fun findByEmail(email: String): Optional<Party>
    fun findByPartyType(partyType: PartyType): List<Party>
    fun findByNameContainingIgnoreCase(name: String): List<Party>
}

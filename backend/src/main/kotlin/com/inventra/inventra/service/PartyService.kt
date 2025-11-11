package com.inventra.inventra.service

import com.inventra.inventra.dto.PartyDto
import com.inventra.inventra.entity.Party
import com.inventra.inventra.entity.PartyType
import com.inventra.inventra.repository.PartyRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

@Service
class PartyService(private val partyRepository: PartyRepository) {

    fun getAllParties(): List<PartyDto> {
        return partyRepository.findAll().map { it.toDto() }
    }

    fun getPartyById(id: Long): PartyDto {
        val party = partyRepository.findById(id)
            .orElseThrow { RuntimeException("Party not found with id: $id") }
        return party.toDto()
    }

    fun getPartyByEmail(email: String): PartyDto {
        val party = partyRepository.findByEmail(email)
            .orElseThrow { RuntimeException("Party not found with email: $email") }
        return party.toDto()
    }

    @Transactional
    fun createParty(dto: PartyDto): PartyDto {
        if (partyRepository.findByEmail(dto.email).isPresent) {
            throw RuntimeException("Party with email ${dto.email} already exists")
        }

        val party = Party(
            name = dto.name,
            email = dto.email,
            phone = dto.phone,
            address = dto.address,
            partyType = PartyType.valueOf(dto.partyType)
        )
        return partyRepository.save(party).toDto()
    }

    @Transactional
    fun updateParty(id: Long, dto: PartyDto): PartyDto {
        val existing = partyRepository.findById(id)
            .orElseThrow { RuntimeException("Party not found with id: $id") }

        val updated = existing.copy(
            name = dto.name,
            email = dto.email,
            phone = dto.phone,
            address = dto.address,
            partyType = PartyType.valueOf(dto.partyType)
        )
        return partyRepository.save(updated).toDto()
    }

    @Transactional
    fun deleteParty(id: Long) {
        if (!partyRepository.existsById(id)) {
            throw RuntimeException("Party not found with id: $id")
        }
        partyRepository.deleteById(id)
    }

    fun searchParties(name: String): List<PartyDto> {
        return partyRepository.findByNameContainingIgnoreCase(name).map { it.toDto() }
    }

    fun getPartiesByType(type: String): List<PartyDto> {
        return partyRepository.findByPartyType(PartyType.valueOf(type)).map { it.toDto() }
    }

    private fun Party.toDto() = PartyDto(
        id = id,
        name = name,
        email = email,
        phone = phone,
        address = address,
        partyType = partyType.name
    )
}

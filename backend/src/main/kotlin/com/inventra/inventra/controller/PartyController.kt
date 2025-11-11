package com.inventra.inventra.controller

import com.inventra.inventra.dto.ApiResponse
import com.inventra.inventra.dto.PartyDto
import com.inventra.inventra.service.PartyService
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/parties")
class PartyController(private val partyService: PartyService) {

    @GetMapping
    fun getAllParties(): ResponseEntity<ApiResponse<List<PartyDto>>> {
        val parties = partyService.getAllParties()
        return ResponseEntity.ok(ApiResponse(
            success = true,
            message = "Parties retrieved successfully",
            data = parties
        ))
    }

    @GetMapping("/{id}")
    fun getPartyById(@PathVariable id: Long): ResponseEntity<ApiResponse<PartyDto>> {
        return try {
            val party = partyService.getPartyById(id)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Party retrieved successfully",
                data = party
            ))
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiResponse(
                success = false,
                message = e.message ?: "Party not found",
                data = null
            ))
        }
    }

    @PostMapping
    fun createParty(@Valid @RequestBody dto: PartyDto): ResponseEntity<ApiResponse<PartyDto>> {
        return try {
            val created = partyService.createParty(dto)
            ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse(
                success = true,
                message = "Party created successfully",
                data = created
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Failed to create party",
                data = null
            ))
        }
    }

    @PutMapping("/{id}")
    fun updateParty(@PathVariable id: Long, @Valid @RequestBody dto: PartyDto): ResponseEntity<ApiResponse<PartyDto>> {
        return try {
            val updated = partyService.updateParty(id, dto)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Party updated successfully",
                data = updated
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Failed to update party",
                data = null
            ))
        }
    }

    @DeleteMapping("/{id}")
    fun deleteParty(@PathVariable id: Long): ResponseEntity<ApiResponse<Nothing>> {
        return try {
            partyService.deleteParty(id)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Party deleted successfully",
                data = null
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Failed to delete party",
                data = null
            ))
        }
    }

    @GetMapping("/search")
    fun searchParties(@RequestParam name: String): ResponseEntity<ApiResponse<List<PartyDto>>> {
        val parties = partyService.searchParties(name)
        return ResponseEntity.ok(ApiResponse(
            success = true,
            message = "Search completed successfully",
            data = parties
        ))
    }

    @GetMapping("/type/{type}")
    fun getPartiesByType(@PathVariable type: String): ResponseEntity<ApiResponse<List<PartyDto>>> {
        return try {
            val parties = partyService.getPartiesByType(type)
            ResponseEntity.ok(ApiResponse(
                success = true,
                message = "Parties retrieved successfully",
                data = parties
            ))
        } catch (e: Exception) {
            ResponseEntity.badRequest().body(ApiResponse(
                success = false,
                message = e.message ?: "Invalid party type",
                data = null
            ))
        }
    }
}

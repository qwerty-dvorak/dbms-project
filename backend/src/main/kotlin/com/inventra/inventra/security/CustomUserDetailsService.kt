package com.inventra.inventra.security

import com.inventra.inventra.repository.PartyRepository
import org.springframework.security.core.userdetails.User
import org.springframework.security.core.userdetails.UserDetails
import org.springframework.security.core.userdetails.UserDetailsService
import org.springframework.security.core.userdetails.UsernameNotFoundException
import org.springframework.stereotype.Service

@Service
class CustomUserDetailsService(
    private val partyRepository: PartyRepository
) : UserDetailsService {

    override fun loadUserByUsername(email: String): UserDetails {
        val party = partyRepository.findByEmail(email)
            .orElseThrow { UsernameNotFoundException("User not found with email: $email") }

        return User.builder()
            .username(party.email)
            .password("") // No password for demo purposes
            .authorities("USER")
            .build()
    }
}

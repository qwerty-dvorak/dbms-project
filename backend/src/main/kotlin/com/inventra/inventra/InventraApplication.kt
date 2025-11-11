package com.inventra.inventra

import org.springframework.boot.autoconfigure.SpringBootApplication
import org.springframework.boot.runApplication

@SpringBootApplication
class InventraApplication

fun main(args: Array<String>) {
	runApplication<InventraApplication>(*args)
}

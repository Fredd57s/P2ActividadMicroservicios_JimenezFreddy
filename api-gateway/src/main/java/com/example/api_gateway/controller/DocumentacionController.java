package com.example.api_gateway.controller;

import io.swagger.v3.oas.annotations.Hidden;
import java.net.URI;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@Hidden
@RestController
public class DocumentacionController {
    @GetMapping("/docs")
    public ResponseEntity<Void> documentacion() {
        return ResponseEntity.status(HttpStatus.FOUND)
            .location(URI.create("/swagger-ui.html"))
            .build();
    }
}

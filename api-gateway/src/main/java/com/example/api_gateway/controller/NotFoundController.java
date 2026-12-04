package com.example.api_gateway.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;
import io.swagger.v3.oas.annotations.responses.ApiResponse;

@RestController
public class NotFoundController {
    @ResponseStatus(HttpStatus.NOT_FOUND)
    @ApiResponse(responseCode = "404", description = "Ruta no encontrada")
    @GetMapping("/not-found")
    public Map<String, Object> notFound(){
        return Map.of(
            "status", 404,
            "error", "No encontrado",
            "mensaje", "La API no tiene esa ruta"
        );
    }
}

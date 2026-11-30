package com.example.api_gateway.controller;

import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DocumentacionController {
    @GetMapping(value = "/docs", produces = "text/html")
    public String documentacion() {
        return """
            <!doctype html><html lang="es"><head><meta charset="utf-8"><title>Documentación API</title><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui.css"></head><body><div id="swagger-ui"></div><script src="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui-bundle.js"></script><script>SwaggerUIBundle({url:"/openapi.json",dom_id:"#swagger-ui",validatorUrl:null})</script></body></html>
            """;
    }

    @GetMapping(value = "/openapi.json", produces = "application/json")
    public Resource especificacion() {
        return new ClassPathResource("gateway-openapi.json");
    }
}

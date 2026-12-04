package com.example.api_gateway;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {
    @Bean
    public OpenAPI gatewayOpenAPI() {
        return new OpenAPI().info(new Info()
            .title("API Gateway - Sistema de Microservicios")
            .description("Punto de acceso a Cliente, Producto y Factura")
            .version("1.0.0"));
    }
}

import fastify from "fastify";
import { sequelize } from "./src/config/database";
import { clienteRouter } from "./src/routes/cliente.router";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";

const app = fastify({
    logger: true,
    ajv: { customOptions: { coerceTypes: false, removeAdditional: false } }
});

await app.register(swagger, {
    openapi: {
        info: {
            title: "API Servicio Cliente",
            description: "Registro y gestión de clientes",
            version: "1.0.0"
        },
        servers: [{ url: "/" }],
        tags: [{ name: "Clientes" }]
    }
});
await app.register(swaggerUI, { routePrefix: "/docs" });
app.addHook("onRequest", async (req, res) => {
    if (req.method === "GET" && req.url.split("?")[0] === "/api/clientes") {
        res.header("Vary", "Accept");
        if (req.headers.accept?.includes("text/html")) return res.redirect("/docs");
    }
});
app.register(clienteRouter, {prefix: "/api"});
try {
    await sequelize.authenticate();
    await sequelize.sync();
    await app.listen({port: Number(process.env.PORT) || 3001, host: "0.0.0.0"});
} catch (error) {
    app.log.error(error);
    process.exit(1);
}

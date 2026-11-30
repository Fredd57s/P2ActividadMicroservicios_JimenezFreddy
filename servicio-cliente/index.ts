import fastify from "fastify";
import { sequelize } from "./src/config/database";
import { clienteRouter } from "./src/routes/cliente.router";
import documento from "./openapi.json";

const app = fastify({logger: true});
app.addHook("onRequest", async (req, res) => {
    if (req.method === "GET" && req.url.split("?")[0] === "/api/clientes") {
        res.header("Vary", "Accept");
        if (req.headers.accept?.includes("text/html")) return res.redirect("/api/clientes/docs");
    }
});
app.get("/api/clientes/docs", async (_, res) => res.type("text/html").send(`<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Documentación API</title><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui.css"></head><body><div id="swagger-ui"></div><script src="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui-bundle.js"></script><script>SwaggerUIBundle({url:"/api/clientes/openapi.json",dom_id:"#swagger-ui",validatorUrl:null})</script></body></html>`));
app.get("/api/clientes/openapi.json", async () => documento);
app.register(clienteRouter, {prefix: "/api"});
try {
    await sequelize.authenticate();
    await sequelize.sync();
    await app.listen({port: Number(process.env.PORT) || 3001, host: "0.0.0.0"});
} catch (error) {
    app.log.error(error);
    process.exit(1);
}

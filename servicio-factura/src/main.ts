import { NestFactory } from '@nestjs/core';
import type { Request, Response, NextFunction } from 'express';
import { readFileSync } from 'node:fs';
import { AppModule } from './app.module.js';

const app = await NestFactory.create(AppModule);
const documento = JSON.parse(readFileSync('openapi.json', 'utf8'));
app.setGlobalPrefix('api');
app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.method !== 'GET') return next();
    if (req.path === '/api/facturas') {
        res.vary('Accept');
        if (req.headers.accept?.includes('text/html')) return res.redirect('/api/facturas/docs');
    }
    if (req.path === '/api/facturas/openapi.json') return res.json(documento);
    if (req.path === '/api/facturas/docs') return res.type('html').send(`<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Documentación API</title><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui.css"></head><body><div id="swagger-ui"></div><script src="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui-bundle.js"></script><script>SwaggerUIBundle({url:"/api/facturas/openapi.json",dom_id:"#swagger-ui",validatorUrl:null})</script></body></html>`);
    next();
});
await app.listen(Number(process.env.PORT ?? 3003), '0.0.0.0');

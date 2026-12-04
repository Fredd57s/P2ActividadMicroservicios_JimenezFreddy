import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import type { Request, Response, NextFunction } from 'express';
import { AppModule } from './app.module.js';

const app = await NestFactory.create(AppModule);
app.setGlobalPrefix('api');

app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.method === 'GET' && req.path === '/api/facturas') {
        res.vary('Accept');
        if (req.headers.accept?.includes('text/html')) return res.redirect('/docs');
    }
    next();
});

const config = new DocumentBuilder()
    .setTitle('API Servicio Factura')
    .setDescription('Gestión de facturas y sus detalles')
    .setVersion('1.0.0')
    .addServer('/')
    .addTag('Facturas')
    .build();
SwaggerModule.setup('docs', app, () => SwaggerModule.createDocument(app, config));

await app.listen(Number(process.env.PORT ?? 3003), '0.0.0.0');

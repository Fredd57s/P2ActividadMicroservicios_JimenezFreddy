import { Controller, Get, Post, Patch, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { FacturaService } from './factura.service.js';
import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { DetalleEntradaDto, FacturaDto, FacturaParcialDto } from './factura.dto.js';

@ApiTags('Facturas')

@Controller('facturas')
export class FacturaController {
    constructor(private readonly facturaService: FacturaService){}

    @Get()
    @ApiOperation({ summary: 'Listar facturas' })
    @ApiResponse({ status: 200, description: 'Operación completada', type: [FacturaDto] })
    listar(){
        return this.facturaService.listar();
    }

    @Get(':codigo')
    @ApiOperation({ summary: 'Consultar factura' })
    @ApiParam({ name: 'codigo', schema: { type: 'string', example: 'FAC-0001' } })
    @ApiResponse({ status: 200, description: 'Operación completada', type: FacturaDto })
    @ApiResponse({ status: 404, description: 'No se encontró el recurso solicitado' })
    consultar(@Param('codigo')codigo: string){
        return this.facturaService.consultar(codigo);
    }

    @Post()
    @ApiOperation({ summary: 'Registrar factura y verificar cliente' })
    @ApiBody({ type: FacturaDto })
    @ApiResponse({ status: 201, description: 'Operación completada', type: FacturaDto })
    @ApiResponse({ status: 400, description: 'Datos inválidos' })
    @ApiResponse({ status: 404, description: 'No se encontró el recurso solicitado' })
    @ApiResponse({ status: 409, description: 'Conflicto con los datos actuales' })
    @ApiResponse({ status: 503, description: 'Servicio externo no disponible' })
    crear(@Body() data: any) {
        return this.facturaService.crear(data);
    }

    @Patch(':codigo')
    @ApiOperation({ summary: 'Actualizar factura' })
    @ApiParam({ name: 'codigo', schema: { type: 'string', example: 'FAC-0001' } })
    @ApiBody({ type: FacturaParcialDto })
    @ApiResponse({ status: 200, description: 'Operación completada', type: FacturaDto })
    @ApiResponse({ status: 400, description: 'Datos inválidos' })
    @ApiResponse({ status: 404, description: 'No se encontró el recurso solicitado' })
    @ApiResponse({ status: 503, description: 'Servicio externo no disponible' })
    actualizar(@Param('codigo') codigo: string, @Body() data: Partial<any>) {
        return this.facturaService.actualizar2(codigo, data);
    }

    @Delete(':codigo')
    @ApiOperation({ summary: 'Eliminar factura' })
    @ApiParam({ name: 'codigo', schema: { type: 'string', example: 'FAC-0001' } })
    @ApiResponse({ status: 200, description: 'Operación completada', schema: { type: 'object', properties: { mensaje: { type: 'string' } } } })
    @ApiResponse({ status: 404, description: 'No se encontró el recurso solicitado' })
    eliminar(@Param('codigo') codigo: string) {
        return this.facturaService.eliminar(codigo);
    }

    @Post(':codigo/detalles')
    @ApiOperation({ summary: 'Agregar detalle con el precio de Producto' })
    @ApiParam({ name: 'codigo', schema: { type: 'string', example: 'FAC-0001' } })
    @ApiBody({ type: DetalleEntradaDto })
    @ApiResponse({ status: 201, description: 'Operación completada', type: FacturaDto })
    @ApiResponse({ status: 400, description: 'Datos inválidos' })
    @ApiResponse({ status: 404, description: 'No se encontró el recurso solicitado' })
    @ApiResponse({ status: 409, description: 'Conflicto con los datos actuales' })
    @ApiResponse({ status: 503, description: 'Servicio externo no disponible' })
    agregarDetalle(
        @Param('codigo') codigo: string, @Body() data: any) {
        return this.facturaService.agregarDetalle(codigo, data);
    }

    @Delete(':codigo/detalles/:detalleId')
    @ApiOperation({ summary: 'Eliminar detalle y recalcular totales' })
    @ApiParam({ name: 'codigo', schema: { type: 'string', example: 'FAC-0001' } })
    @ApiParam({ name: 'detalleId', schema: { type: 'integer', example: 1 } })
    @ApiResponse({ status: 200, description: 'Operación completada', type: FacturaDto })
    @ApiResponse({ status: 400, description: 'Datos inválidos' })
    @ApiResponse({ status: 404, description: 'No se encontró el recurso solicitado' })
    @ApiResponse({ status: 409, description: 'Conflicto con los datos actuales' })
    eliminarDetalle(
        @Param('codigo') codigo: string,
        @Param('detalleId', ParseIntPipe) detalleId: number
    ) {
        return this.facturaService.eliminarDetalle2(codigo, detalleId);
    }

    @Patch(':codigo/detalle/:codigoDetalle')
    @ApiOperation({ summary: 'Actualizar cantidad y recalcular totales' })
    @ApiParam({ name: 'codigo', schema: { type: 'string', example: 'FAC-0001' } })
    @ApiParam({ name: 'codigoDetalle', schema: { type: 'integer', example: 1 } })
    @ApiBody({ schema: { type: 'object', required: ['cantidad'], properties: { cantidad: { type: 'integer', minimum: 1, example: 4 } } } })
    @ApiResponse({ status: 200, description: 'Operación completada', type: FacturaDto })
    @ApiResponse({ status: 400, description: 'Datos inválidos' })
    @ApiResponse({ status: 404, description: 'No se encontró el recurso solicitado' })
    @ApiResponse({ status: 409, description: 'Conflicto con los datos actuales' })
    @ApiResponse({ status: 503, description: 'Servicio externo no disponible' })
    actualizarDetalle(
        @Param('codigo') codigo: string,
        @Param('codigoDetalle', ParseIntPipe) codigoDetalle: number,
        @Body('cantidad', ParseIntPipe) cantidad: number
    ) {
        return this.facturaService.actualizarDetalle(codigo, codigoDetalle, cantidad);
    }

}

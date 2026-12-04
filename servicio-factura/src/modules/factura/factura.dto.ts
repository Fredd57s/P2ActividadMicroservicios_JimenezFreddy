import { ApiProperty, PartialType } from '@nestjs/swagger';
import type { Factura } from '../../models/factura.model.js';
import type { DetalleFactura } from '../../models/detalles-factura.model.js';

export class DetalleEntradaDto {
    @ApiProperty({ example: 1, type: 'integer' })
    codigo!: number;

    @ApiProperty({ example: 1, type: 'integer' })
    cod_producto!: number;

    @ApiProperty({ example: 2, type: 'integer' })
    cantidad!: number;
}

export class DetalleDto extends DetalleEntradaDto implements DetalleFactura {
    @ApiProperty({ example: 20, type: 'number' })
    subtotal!: number;
}

export class FacturaDto implements Factura {
    @ApiProperty({ example: "FAC-0001" })
    codigo!: string;

    @ApiProperty({ example: 1, type: 'integer' })
    cod_cliente!: number;

    @ApiProperty({ example: "2026-12-03T12:00:00Z", format: 'date-time' })
    fecha!: string;

    @ApiProperty({ example: 0, type: 'number' })
    total!: number;

    @ApiProperty({ example: 0, type: 'number' })
    descuento!: number;

    @ApiProperty({ example: 0, type: 'number' })
    iva!: number;

    @ApiProperty({ example: 0, type: 'number' })
    total_a_pagar!: number;

    @ApiProperty({ example: [], type: [DetalleDto] })
    detalles_factura!: DetalleDto[];
}

export class FacturaParcialDto extends PartialType(FacturaDto) {}

import { IsString, IsOptional, IsEmail, ValidateNested, IsArray, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

class PedidoItemDto {
  @IsInt()
  @Min(1)
  productoId: number;

  @IsInt()
  @Min(1)
  cantidad: number;
}

export class CreatePedidoDto {
  @IsString()
  clienteNombre: string;

  @IsOptional()
  @IsEmail()
  clienteEmail?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PedidoItemDto)
  items: PedidoItemDto[];
}

import { Controller, Get, Post, Body } from '@nestjs/common';
import { ProductosService } from './productos.service';
import { Producto } from './producto.entity';
import { CreateProductoDto } from './dto/create-producto.dto';

@Controller('productos')
export class ProductosController {
  constructor(private readonly service: ProductosService) {}

  @Get()
  getAll() {
    return this.service.findAll();
  }

  @Post()
  create(@Body() body: CreateProductoDto) {
    return this.service.create(body);
  }
}

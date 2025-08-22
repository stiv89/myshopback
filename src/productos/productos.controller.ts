import { Controller, Get, Post, Body, Put, Param, Delete, UseGuards, ParseIntPipe } from '@nestjs/common';
import { ProductosService } from './productos.service';
import { Producto } from './producto.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { ApiKeyGuard } from '../common/guards/api-key.guard';

@Controller('productos')
export class ProductosController {
  constructor(private readonly service: ProductosService) {}

  @Get()
  getAll() {
    return this.service.findAll();
  }

  @Post()
  @UseGuards(ApiKeyGuard)
  create(@Body() body: CreateProductoDto) {
    return this.service.create(body);
  }

  @Put(':id')
  @UseGuards(ApiKeyGuard)
  update(@Param('id', ParseIntPipe) id: number, @Body() body: Partial<CreateProductoDto>) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  @UseGuards(ApiKeyGuard)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}

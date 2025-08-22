import { Controller, Post, Get, Body } from '@nestjs/common';
import { PedidosService } from './pedidos.service';
import { Pedido } from './pedido.entity';
import { CreatePedidoDto } from './dto/create-pedido.dto';

@Controller('pedidos')
export class PedidosController {
  constructor(private readonly pedidosService: PedidosService) {}

  @Post()
  crearPedido(@Body() body: CreatePedidoDto): Promise<Pedido> {
    return this.pedidosService.crearPedido(body);
  }

  @Get()
  listarPedidos() {
    return this.pedidosService.listarPedidos();
  }
}

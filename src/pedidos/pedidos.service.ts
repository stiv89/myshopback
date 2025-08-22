import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Pedido } from './pedido.entity';
import { PedidoDetalle } from './pedido-detalle.entity';
import { Producto } from '../productos/producto.entity';

@Injectable()
export class PedidosService {
  constructor(
    @InjectRepository(Pedido) private pedidosRepo: Repository<Pedido>,
    @InjectRepository(PedidoDetalle) private detallesRepo: Repository<PedidoDetalle>,
    @InjectRepository(Producto) private productosRepo: Repository<Producto>,
    private dataSource: DataSource,
  ) {}

  async crearPedido(dto: {
    clienteNombre: string;
    clienteEmail?: string;
    items: { productoId: number; cantidad: number }[];
  }): Promise<Pedido> {
    return await this.dataSource.transaction(async manager => {
      let total = 0;
      const detalles: PedidoDetalle[] = [];

      for (const item of dto.items) {
        const producto = await manager.findOne(Producto, { where: { id: item.productoId } });

        if (!producto) {
          throw new BadRequestException(`Producto ${item.productoId} no encontrado`);
        }
        if (producto.stock < item.cantidad) {
          throw new BadRequestException(`Stock insuficiente para ${producto.nombre}`);
        }

        // Calcular precios
        const precioUnit = Number(producto.precio);
        const subtotal = precioUnit * item.cantidad;
        total += subtotal;

        // Restar stock
        producto.stock -= item.cantidad;
        await manager.save(producto);

        // Crear detalle
        const detalle = manager.create(PedidoDetalle, {
          producto,
          cantidad: item.cantidad,
          precioUnit,
          subtotal,
        });
        detalles.push(detalle);
      }

      // Crear pedido
      const pedido = manager.create(Pedido, {
        clienteNombre: dto.clienteNombre,
        clienteEmail: dto.clienteEmail,
        total,
        detalles,
      });

      return await manager.save(pedido);
    });
  }

  async listarPedidos(): Promise<Pedido[]> {
    return this.pedidosRepo.find({ relations: ['detalles', 'detalles.producto'] });
  }
}

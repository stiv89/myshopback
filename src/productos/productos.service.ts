// src/productos/productos.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DeepPartial } from 'typeorm';
import { Producto } from './producto.entity';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private repo: Repository<Producto>,
  ) {}

  findAll() {
    return this.repo.find();
  }

  create(data: Partial<Producto>) {
    // asegurar que 'data' es un objeto, no un array
    const payload: DeepPartial<Producto> = {
      nombre: data.nombre!,
      descripcion: data.descripcion ?? undefined,
      precio: Number(data.precio),
      stock: Number(data.stock ?? 0),
      imagenUrl: data.imagenUrl ?? undefined,
      activo: data.activo ?? true,
    };

    const nuevo = this.repo.create(payload); // <-- objeto, no array
    return this.repo.save(nuevo);
  }
  async update(id: number, data: Partial<Producto>) {
  const producto = await this.repo.findOne({ where: { id } });
  if (!producto) {
    throw new Error(`Producto con id ${id} no encontrado`);
  }
  Object.assign(producto, data);
  return this.repo.save(producto);
}

async remove(id: number) {
  const producto = await this.repo.findOne({ where: { id } });
  if (!producto) {
    throw new Error(`Producto con id ${id} no encontrado`);
  }
  return this.repo.remove(producto);
}
}

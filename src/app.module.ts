import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductosModule } from './productos/productos.module';
import { PedidosModule } from './pedidos/pedidos.module';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',       // o IP de tu servidor
      port: 5432,
      username: 'admin',
      password: 'admin',
      database: 'tienda-api',
      autoLoadEntities: true,
      synchronize: true,  // solo en desarrollo
    }),
    ProductosModule,
    PedidosModule,
  ],
})
export class AppModule {}

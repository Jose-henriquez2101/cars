import { Module } from '@nestjs/common';
import { CarsModule } from './cars/cars.module';
import { BrandsModule } from './brands/brands.module';
import { SeedModule } from './seed/seed.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '123',
      database: 'carsdb',
      autoLoadEntities: true,
      synchronize: true, //solo para desarrollo
    }),
    CarsModule, BrandsModule, SeedModule],
  controllers: [],
  providers: [],
})
export class AppModule {}

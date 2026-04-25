import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoriesModule } from './categories/categories.module';
import { ProductsModule } from './products/products.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [  TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'backend_labs',
      autoLoadEntities: true,
      synchronize: true,
    }),
    CategoriesModule, 
    ProductsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

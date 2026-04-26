// src/seed.ts
import { seeder } from 'nestjs-seeder';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './products/entities/product.entity';
import { Category } from './categories/entities/category.entity';
// Імпортуй свій Seeder клас (створи його окремо, як ми обговорювали раніше)
import { ProductSeeder } from './products/product.seeder'; 

seeder({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres', // переконайся, що дані збігаються з твоїми
      password: 'postgres',
      database: 'backend_labs',
      entities: [Product, Category],
      synchronize: true, 
    }),
    TypeOrmModule.forFeature([Product, Category]),
  ],
}).run([ProductSeeder]);
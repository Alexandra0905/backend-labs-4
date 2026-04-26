import { Injectable } from '@nestjs/common';
import { Seeder } from 'nestjs-seeder';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductSeeder implements Seeder {
  constructor(
    @InjectRepository(Product) private readonly productRepo: Repository<Product>,
  ) {}

  // Метод, який створює дані
  async seed(): Promise<any> {
    const products = [
      { name: 'Smartphone', description: 'Смартфон з чудовою камерою', price: 500, image: 'phone.jpg' },
      { name: 'Laptop', description: 'Потужний ноутбук', price: 1500, image: 'laptop.jpg' },
    ];
    return this.productRepo.save(products);
  }

  // Метод, який видаляє дані (корисно для перезапуску)
  async drop(): Promise<any> {
    return this.productRepo.delete({});
  }
}

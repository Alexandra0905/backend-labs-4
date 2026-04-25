import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { paginate, PaginateQuery } from 'nestjs-paginate';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private repo: Repository<Product>,
  ) {}

  create(createProductDto: CreateProductDto) {
    return this.repo.save(createProductDto);
  }

  findAll(query: PaginateQuery) {
    return paginate(query, this.repo, {
      relations: ['category'],
      sortableColumns: ['id', 'name', 'price'],
      searchableColumns: ['name', 'description'],
      defaultSortBy: [['id', 'DESC']],
    });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id } });
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return this.repo.update(id, updateProductDto);
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}

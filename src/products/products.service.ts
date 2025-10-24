import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductsService {

  constructor(
    @InjectRepository(Product) private readonly productRepo: Repository<Product>,
  ) { }

  create(createProductDto: CreateProductDto) {
    return this.productRepo.save(createProductDto);
  }

  findAll() {
    return this.productRepo.find();
  }

  findOne(id: number) {
    return this.productRepo.findOne({ where: { id } });
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const product = await this.productRepo.preload({ id, ...updateProductDto });
    if (!product) {
      throw new NotFoundException("Bunday IDlik product yoq ❌");
    }
    return this.productRepo.save(product);
  }

  async remove(id: number) {
    await this.productRepo.delete({ id });
    return id;
  }
}

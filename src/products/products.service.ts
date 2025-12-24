import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Product } from '../entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly em: EntityManager) {}

  async findAll(): Promise<Product[]> {
    return this.em.find(Product, {});
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.em.findOne(Product, { id });
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const existingProduct = await this.em.findOne(Product, { sku: createProductDto.sku });
    if (existingProduct) {
      throw new ConflictException('Product with this SKU already exists');
    }

    const product = this.em.create(Product, {
      name: createProductDto.name,
      sku: createProductDto.sku,
      price: createProductDto.price.toString(),
    });

    await this.em.persist(product).flush();
    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.findOne(id);

    if (updateProductDto.sku && updateProductDto.sku !== product.sku) {
      const existingProduct = await this.em.findOne(Product, { sku: updateProductDto.sku });
      if (existingProduct) {
        throw new ConflictException('Product with this SKU already exists');
      }
    }

    if (updateProductDto.name) product.name = updateProductDto.name;
    if (updateProductDto.sku) product.sku = updateProductDto.sku;
    if (updateProductDto.price !== undefined) product.price = updateProductDto.price.toString();

    await this.em.flush();
    return product;
  }

  async remove(id: number): Promise<void> {
    const product = await this.findOne(id);
    await this.em.remove(product).flush();
  }
}

import type { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { Product } from '../entities/product.entity';

export class ProductSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const products = [
      { name: 'Laptop Pro 15', sku: 'LAPTOP-001', price: '1299.99' },
      { name: 'Wireless Mouse', sku: 'MOUSE-001', price: '29.99' },
      { name: 'Mechanical Keyboard', sku: 'KEYBOARD-001', price: '149.99' },
      { name: 'USB-C Hub', sku: 'HUB-001', price: '59.99' },
      { name: '4K Monitor 27"', sku: 'MONITOR-001', price: '449.99' },
      { name: 'Webcam HD', sku: 'WEBCAM-001', price: '79.99' },
      { name: 'Noise Cancelling Headphones', sku: 'HEADPHONES-001', price: '299.99' },
      { name: 'External SSD 1TB', sku: 'SSD-001', price: '129.99' },
    ];

    for (const productData of products) {
      const existingProduct = await em.findOne(Product, { sku: productData.sku });
      if (!existingProduct) {
        const product = em.create(Product, productData);
        em.persist(product);
      }
    }
  }
}

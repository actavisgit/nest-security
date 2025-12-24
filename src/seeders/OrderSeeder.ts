import type { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { Order, OrderStatus } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';
import { User } from '../entities/user.entity';
import { Product } from '../entities/product.entity';

export class OrderSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const users = await em.find(User, { email: { $ne: 'admin@example.com' } });
    const products = await em.find(Product, {});

    if (users.length === 0 || products.length === 0) {
      throw new Error('Users and Products must be seeded before orders');
    }

    const orderData = [
      {
        userEmail: 'john@example.com',
        status: OrderStatus.DELIVERED,
        items: [
          { sku: 'LAPTOP-001', quantity: 1 },
          { sku: 'MOUSE-001', quantity: 2 },
        ],
      },
      {
        userEmail: 'john@example.com',
        status: OrderStatus.PROCESSING,
        items: [{ sku: 'KEYBOARD-001', quantity: 1 }],
      },
      {
        userEmail: 'jane@example.com',
        status: OrderStatus.PENDING,
        items: [
          { sku: 'MONITOR-001', quantity: 1 },
          { sku: 'WEBCAM-001', quantity: 1 },
          { sku: 'HEADPHONES-001', quantity: 1 },
        ],
      },
      {
        userEmail: 'bob@example.com',
        status: OrderStatus.SHIPPED,
        items: [
          { sku: 'SSD-001', quantity: 2 },
          { sku: 'HUB-001', quantity: 1 },
        ],
      },
    ];

    for (const data of orderData) {
      const user = users.find((u) => u.email === data.userEmail);
      if (!user) continue;

      const existingOrders = await em.find(Order, { user });
      if (existingOrders.length > 0) continue;

      const order = em.create(Order, {
        user,
        status: data.status,
      });

      for (const itemData of data.items) {
        const product = products.find((p) => p.sku === itemData.sku);
        if (!product) continue;

        const orderItem = em.create(OrderItem, {
          order,
          product,
          quantity: itemData.quantity,
        });
        order.items.add(orderItem);
      }

      em.persist(order);
    }
  }
}

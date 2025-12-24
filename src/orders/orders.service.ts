import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Order } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';
import { Product } from '../entities/product.entity';
import { User } from '../entities/user.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrdersService {
  constructor(private readonly em: EntityManager) {}

  async findAll(currentUser: User): Promise<Order[]> {
    const isAdmin = currentUser.roles.getItems().some((role) => role.name === 'admin');

    if (isAdmin) {
      return this.em.find(Order, {}, { populate: ['user', 'items', 'items.product'] });
    }

    return this.em.find(Order, { user: currentUser }, { populate: ['items', 'items.product'] });
  }

  async findOne(id: number, currentUser: User): Promise<Order> {
    const order = await this.em.findOne(
      Order,
      { id },
      { populate: ['user', 'items', 'items.product'] },
    );

    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }

    const isAdmin = currentUser.roles.getItems().some((role) => role.name === 'admin');
    const isOwner = order.user.id === currentUser.id;

    if (!isAdmin && !isOwner) {
      throw new ForbiddenException('You can only access your own orders');
    }

    return order;
  }

  async create(createOrderDto: CreateOrderDto, currentUser: User): Promise<Order> {
    const order = this.em.create(Order, {
      user: currentUser,
    });

    for (const itemDto of createOrderDto.items) {
      const product = await this.em.findOne(Product, { id: itemDto.productId });
      if (!product) {
        throw new NotFoundException(`Product with ID ${itemDto.productId} not found`);
      }

      const orderItem = this.em.create(OrderItem, {
        order,
        product,
        quantity: itemDto.quantity,
      });

      order.items.add(orderItem);
    }

    await this.em.persist(order).flush();
    return order;
  }

  async update(id: number, updateOrderDto: UpdateOrderDto, currentUser: User): Promise<Order> {
    const order = await this.findOne(id, currentUser);

    const isAdmin = currentUser.roles.getItems().some((role) => role.name === 'admin');
    if (!isAdmin) {
      throw new ForbiddenException('Only admins can update order status');
    }

    if (updateOrderDto.status) {
      order.status = updateOrderDto.status;
    }

    await this.em.flush();
    return order;
  }

  async remove(id: number, currentUser: User): Promise<void> {
    const order = await this.findOne(id, currentUser);

    const isAdmin = currentUser.roles.getItems().some((role) => role.name === 'admin');
    if (!isAdmin) {
      throw new ForbiddenException('Only admins can delete orders');
    }

    await this.em.remove(order).flush();
  }
}

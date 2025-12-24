import { Entity, PrimaryKey, Property, OneToMany, Collection } from '@mikro-orm/core';
import { OrderItem } from './order-item.entity';

@Entity()
export class Product {
  @PrimaryKey()
  id!: number;

  @Property()
  name!: string;

  @Property({ unique: true })
  sku!: string;

  @Property({ type: 'decimal', precision: 10, scale: 2 })
  price!: string;

  @OneToMany(() => OrderItem, (orderItem) => orderItem.product)
  orderItems = new Collection<OrderItem>(this);

  @Property({ onCreate: () => new Date() })
  createdAt?: Date;

  @Property({ onCreate: () => new Date(), onUpdate: () => new Date() })
  updatedAt?: Date;
}

import { Entity, PrimaryKey, Property, ManyToMany, Collection } from '@mikro-orm/core';
import { User } from './user.entity';

@Entity()
export class Role {
  @PrimaryKey()
  id!: number;

  @Property({ unique: true })
  name!: string;

  @Property({ nullable: true })
  description?: string;

  @ManyToMany(() => User, (user) => user.roles)
  users = new Collection<User>(this);

  @Property({ onCreate: () => new Date() })
  createdAt?: Date;

  @Property({ onCreate: () => new Date(), onUpdate: () => new Date() })
  updatedAt?: Date;
}

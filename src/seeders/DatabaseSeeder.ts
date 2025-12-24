import type { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { RoleSeeder } from './RoleSeeder';
import { ProductSeeder } from './ProductSeeder';
import { UserSeeder } from './UserSeeder';
import { OrderSeeder } from './OrderSeeder';

export class DatabaseSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    return this.call(em, [RoleSeeder, ProductSeeder, UserSeeder, OrderSeeder]);
  }
}

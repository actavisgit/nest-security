import type { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { Role } from '../entities/role.entity';

export class RoleSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const roles = [
      { name: 'admin', description: 'Administrator with full access' },
      { name: 'customer', description: 'Regular customer user' },
    ];

    for (const roleData of roles) {
      const existingRole = await em.findOne(Role, { name: roleData.name });
      if (!existingRole) {
        const role = em.create(Role, roleData);
        em.persist(role);
      }
    }
  }
}

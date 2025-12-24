import type { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';
import { Role } from '../entities/role.entity';

export class UserSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const adminRole = await em.findOne(Role, { name: 'admin' });
    const customerRole = await em.findOne(Role, { name: 'customer' });

    if (!adminRole || !customerRole) {
      throw new Error('Roles must be seeded before users');
    }

    const hashedPassword = await bcrypt.hash('password123', 10);

    const users = [
      { name: 'Admin User', email: 'admin@example.com', password: hashedPassword, role: adminRole },
      { name: 'John Doe', email: 'john@example.com', password: hashedPassword, role: customerRole },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: hashedPassword,
        role: customerRole,
      },
      {
        name: 'Bob Wilson',
        email: 'bob@example.com',
        password: hashedPassword,
        role: customerRole,
      },
    ];

    for (const userData of users) {
      const existingUser = await em.findOne(User, { email: userData.email });
      if (!existingUser) {
        const user = em.create(User, {
          name: userData.name,
          email: userData.email,
          password: userData.password,
        });
        user.roles.add(userData.role);
        em.persist(user);
      }
    }
  }
}

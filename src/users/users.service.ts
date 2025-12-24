import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { User } from '../entities/user.entity';

@Injectable()
export class UsersService {
  constructor(private readonly em: EntityManager) {}

  async findAll(): Promise<User[]> {
    return this.em.find(User, {}, { populate: ['roles'] });
  }

  async findOne(id: number, currentUser: User): Promise<User> {
    const user = await this.em.findOne(User, { id }, { populate: ['roles'] });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    const isAdmin = currentUser.roles.getItems().some((role) => role.name === 'admin');
    const isOwner = currentUser.id === id;

    if (!isAdmin && !isOwner) {
      throw new ForbiddenException('You can only access your own profile');
    }

    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.em.findOne(User, { email }, { populate: ['roles'] });
  }
}

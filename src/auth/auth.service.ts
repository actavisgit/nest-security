import { Injectable, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { EntityManager } from '@mikro-orm/postgresql';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';
import { Role } from '../entities/role.entity';
import { SignUpDto } from './dto/sign-up.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly em: EntityManager,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.em.findOne(User, { email }, { populate: ['roles'] });
    if (user && (await bcrypt.compare(password, user.password))) {
      return user;
    }
    return null;
  }

  async signUp(
    signUpDto: SignUpDto,
  ): Promise<{ access_token: string; user: { id: number; name: string; email: string } }> {
    const existingUser = await this.em.findOne(User, { email: signUpDto.email });
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(signUpDto.password, 10);

    const customerRole = await this.em.findOne(Role, { name: 'customer' });
    if (!customerRole) {
      throw new Error('Default customer role not found. Please run seeders first.');
    }

    const user = this.em.create(User, {
      name: signUpDto.name,
      email: signUpDto.email,
      password: hashedPassword,
    });

    user.roles.add(customerRole);
    await this.em.persist(user).flush();

    const payload = { sub: user.id, email: user.email };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  }

  signIn(user: User): {
    access_token: string;
    user: { id: number; name: string; email: string; roles: string[] };
  } {
    const payload = { sub: user.id, email: user.email };
    const roles = user.roles.getItems().map((role) => role.name);
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        roles,
      },
    };
  }

  logout(): { message: string } {
    return { message: 'Successfully logged out' };
  }
}

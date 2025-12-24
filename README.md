# NestJS Security Application

A NestJS application with PostgreSQL database, MikroORM, JWT authentication, and role-based access control.

## Features

- **PostgreSQL Database** with MikroORM
- **JWT Authentication** using Passport
- **Role-based Access Control** (Admin, Customer)
- **User Management** with encrypted passwords
- **Order Management** with OrderItems
- **Product Catalog**
- **Database Seeding** with sample data

## Tech Stack

- NestJS 11
- MikroORM 6 with PostgreSQL
- Passport JWT
- bcrypt for password hashing
- class-validator for DTO validation
- Docker Compose for PostgreSQL

## Quick Start

### 1. Setup Environment

```bash
# Copy environment file
cp .env.example .env
```

### 2. Start PostgreSQL with Docker

```bash
docker-compose up -d
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Create Database Schema and Seed Data

```bash
npm run schema:create
npm run seed
```

Or run both with:
```bash
npm run db:setup
```

### 5. Start the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

## API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/signup` | Register new user | No |
| POST | `/auth/signin` | Login user | No |
| POST | `/auth/logout` | Logout user | Yes |

### Users

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/users` | Get all users | Admin only |
| GET | `/users/:id` | Get user by ID | Admin or Owner |

### Products

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/products` | Get all products | No |
| GET | `/products/:id` | Get product by ID | No |
| POST | `/products` | Create product | Admin only |
| PUT | `/products/:id` | Update product | Admin only |
| DELETE | `/products/:id` | Delete product | Admin only |

### Orders

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/orders` | Get orders (admin: all, user: own) | Yes |
| GET | `/orders/:id` | Get order by ID | Admin or Owner |
| POST | `/orders` | Create order | Yes |
| PUT | `/orders/:id` | Update order status | Admin only |
| DELETE | `/orders/:id` | Delete order | Admin only |

## Default Seed Users

| Email | Password | Role |
|-------|----------|------|
| admin@example.com | password123 | Admin |
| john@example.com | password123 | Customer |
| jane@example.com | password123 | Customer |
| bob@example.com | password123 | Customer |

## Database Scripts

```bash
# Create schema
npm run schema:create

# Update schema
npm run schema:update

# Drop schema
npm run schema:drop

# Run seeders
npm run seed

# Create migration
npm run migration:create

# Run migrations
npm run migration:up

# Rollback migration
npm run migration:down
```

## Project Structure

```
src/
├── auth/
│   ├── decorators/
│   ├── dto/
│   ├── guards/
│   ├── strategies/
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   └── auth.service.ts
├── entities/
│   ├── order-item.entity.ts
│   ├── order.entity.ts
│   ├── product.entity.ts
│   ├── role.entity.ts
│   └── user.entity.ts
├── orders/
├── products/
├── seeders/
├── users/
├── app.module.ts
├── main.ts
└── mikro-orm.config.ts
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| DB_HOST | Database host | localhost |
| DB_PORT | Database port | 5432 |
| DB_NAME | Database name | nest_security |
| DB_USER | Database user | postgres |
| DB_PASSWORD | Database password | postgres |
| JWT_SECRET | JWT signing secret | - |
| JWT_EXPIRES_IN | JWT expiration time | 1d |

## License

MIT

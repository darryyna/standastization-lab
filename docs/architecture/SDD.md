# SDD — Software Design Document

**Версія:** v1.0  
**Дата:** 2025-01-01  
**Статус:** Затверджено

---

## 1. Архітектурний стиль

Обрано **мікросервісну архітектуру** для забезпечення незалежного масштабування та розгортання окремих модулів системи.

Frontend реалізовано як Angular SPA (Single Page Application), яке взаємодіє з бекендом виключно через REST API.

---

## 2. Основні компоненти

| Сервіс | Відповідальність | Технологія |
|---|---|---|
| **Angular SPA** | Клієнтський інтерфейс | Angular 17, TypeScript |
| **Auth Service** | Автентифікація, видача JWT | Node.js / NestJS |
| **Order Service** | Бізнес-логіка замовлень | Node.js / NestJS |
| **Catalog Service** | Управління каталогом товарів | Node.js / NestJS |
| **PostgreSQL** | Основне сховище даних | PostgreSQL 16 |
| **Redis** | Кешування каталогу | Redis 7 |

---

## 3. Схема взаємодії

```
[Angular SPA]
     |
     ▼ HTTPS
[Nginx Reverse Proxy]
     |
     ├──► [Auth Service :3001]
     ├──► [Order Service :3002]
     └──► [Catalog Service :3003]
              |
              ├──► [PostgreSQL :5432]
              └──► [Redis :6379]
```

---

## 4. API — Основні ендпоінти

### Auth Service

| Метод | URL | Опис |
|---|---|---|
| POST | `/api/v1/auth/login` | Авторизація, повертає JWT |
| POST | `/api/v1/auth/register` | Реєстрація нового користувача |

### Order Service

| Метод | URL | Опис | Вимога |
|---|---|---|---|
| GET | `/api/v1/orders` | Список замовлень | [FR-03](SSD.md#fr-03-відстеження-статусу-замовлення) |
| POST | `/api/v1/orders` | Створити замовлення | [FR-02](SSD.md#fr-02-оформлення-замовлення) |
| PATCH | `/api/v1/orders/:id/status` | Змінити статус | [FR-03](SSD.md#fr-03-відстеження-статусу-замовлення) |

### Catalog Service

| Метод | URL | Опис | Вимога |
|---|---|---|---|
| GET | `/api/v1/products` | Список товарів | [FR-01](SSD.md#fr-01-управління-кошиком) |
| GET | `/api/v1/cart` | Отримати кошик | [FR-01](SSD.md#fr-01-управління-кошиком) |
| POST | `/api/v1/cart` | Додати товар до кошика | [FR-01](SSD.md#fr-01-управління-кошиком) |

---

## 5. Модель даних (основні сутності)

### Order

```
Order {
  id: UUID
  userId: UUID
  status: ENUM(NEW, PAID, PROCESSING, SHIPPED, DONE, CANCELLED)
  items: OrderItem[]
  createdAt: timestamp
  updatedAt: timestamp
}
```

### Product

```
Product {
  id: UUID
  name: string
  price: decimal
  stock: integer
}
```

---

> **Зв'язок з вимогами:** усі API-ендпоінти посилаються на відповідні вимоги з [SSD](SSD.md).
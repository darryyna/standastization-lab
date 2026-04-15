# Test Strategy

**Версія:** v1.0  
**Дата:** 2025-01-01

---

## 1. Загальний підхід

Тестування ґрунтується на вимогах, визначених у [SSD](../architecture/SSD.md). Кожна функціональна вимога (`FR-*`) повинна мати мінімум один тест-кейс.

---

## 2. Рівні тестування

| Рівень | Інструмент | Що покриває |
|---|---|---|
| Unit | Jest | Окремі функції та сервіси Angular/NestJS |
| Integration | Supertest | REST API ендпоінти (Order, Auth, Catalog) |
| E2E | Cypress | Критичні user journeys у браузері |
| Manual | — | UI-перевірка нових фіч перед релізом |

---

## 3. Покриття вимог

| Вимога | Рівень тесту | Пріоритет |
|---|---|---|
| [FR-01](../architecture/SSD.md#fr-01-управління-кошиком) | Unit + E2E | Високий |
| [FR-02](../architecture/SSD.md#fr-02-оформлення-замовлення) | Integration + E2E | Критичний |
| [FR-03](../architecture/SSD.md#fr-03-відстеження-статусу-замовлення) | Integration + Manual | Середній |

---

## 4. Критерії виходу

- Усі Unit та Integration тести проходять у CI.
- Покриття коду (code coverage) ≥ 80% для сервісів бекенду.
- Усі тест-кейси з [Traceability Matrix](traceability-matrix.md) мають статус `Pass`.
- Відсутні відкриті баги з пріоритетом `Critical` або `High`.

---

## 5. Середовище тестування

- **Dev:** локальний Docker Compose
- **CI:** GitHub Actions (автоматичний запуск при кожному PR)
- **Staging:** окремий екземпляр з production-подібними даними
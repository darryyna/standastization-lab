# Developer Onboarding

Цей документ допоможе новому розробнику швидко розпочати роботу з проектом.

---

## 1. Передумови

Встанови на своєму комп'ютері:

- Node.js 20+
- Docker Desktop
- Git
- Angular CLI: `npm install -g @angular/cli`

---

## 2. Запуск проекту локально

```bash
# 1. Клонувати репозиторій
git clone <repo-url>
cd order-management-system

# 2. Запустити інфраструктуру (БД, Redis)
docker compose up -d postgres redis

# 3. Запустити бекенд-сервіси
docker compose up -d auth-service order-service catalog-service

# 4. Запустити Angular SPA
cd frontend
npm install
ng serve
```

Застосунок буде доступний за адресою: `http://localhost:4200`

---

## 3. Корисні команди

| Команда | Опис |
|---|---|
| `ng serve` | Запустити Angular dev server |
| `ng test` | Запустити Unit тести (Jest) |
| `ng e2e` | Запустити E2E тести (Cypress) |
| `docker compose logs -f` | Переглядати логи сервісів |

---

## 4. Де що знаходиться

| Що | Де |
|---|---|
| Функціональні вимоги | [SSD](../architecture/SSD.md) |
| API ендпоінти | [SDD](../architecture/SDD.md#4-api--основні-ендпоінти) |
| Інфраструктура | [ISD](../architecture/ISD.md) |
| Тест-стратегія | [Test Strategy](../quality/test-strategy.md) |

---

## 5. Правила contribution

- Гілки: `feature/<назва>`, `fix/<назва>`
- Pull Request обов'язковий перед merge в будь-яку гілку
- Усі тести мають проходити в CI
- При зміні API — оновити [SDD](../architecture/SDD.md) та [Traceability Matrix](../quality/traceability-matrix.md)
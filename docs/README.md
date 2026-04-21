# Order Management System — Документація

Ласкаво просимо до документації проекту **Web-застосунку для управління замовленнями**.

## Про систему

Система призначена для автоматизації обробки замовлень у сфері торгівлі. Дозволяє створювати замовлення, відстежувати їх статус у реальному часі та керувати каталогом товарів.

**Стек технологій:** Angular 17, REST API, PostgreSQL, Redis, Docker, Nginx

## Навігація по документації

| Документ | Призначення |
|---|---|
| [Специфікація системи (SSD)](architecture/SSD.md) | Функціональні та нефункціональні вимоги |
| [Дизайн системи (SDD)](architecture/SDD.md) | Архітектура, компоненти, API |
| [Інфраструктура (ISD)](architecture/ISD.md) | Середовище розгортання, DevOps |
| [OpenAPI Специфікація](api/openapi.yaml) | Контракт REST API (Swagger) |
| [Стратегія тестування](quality/test-strategy.md) | Підходи та рівні тестування |
| [Матриця простежуваності](quality/traceability-matrix.md) | Зв'язок вимог з тест-кейсами |
| [Onboarding для розробника](developer/onboarding.md) | Як розпочати роботу з проектом |
| [CI/CD Документація](ci-cd-docs.md) | Автоматизація збірки та публікації документації |
| [Definition of Done](definition-of-done.md) | Критерії готовності змін |

## Single Source of Truth

| Тип інформації | Основний документ |
|---|---|
| Функціональні вимоги | [SSD](architecture/SSD.md) |
| Архітектура та API | [SDD](architecture/SDD.md) |
| API-контракт | [OpenAPI](api/openapi.yaml) |
| Тестові сценарії | [Test Strategy](quality/test-strategy.md) + [Traceability Matrix](quality/traceability-matrix.md) |
| Інфраструктура | [ISD](architecture/ISD.md) |
| Процес розробки | [CI/CD Docs](ci-cd-docs.md) + [Definition of Done](definition-of-done.md) |

> Усі інші документи посилаються на ідентифікатори вимог із SSD (`FR-01`, `FR-02`, `FR-03`). Зміна вимог у SSD тягне за собою обов'язкове оновлення пов'язаних документів.

## Документація API (Swagger UI)

Інтерактивна документація API доступна за адресою:

- **Local:** `http://localhost/api-docs` (після `docker compose up`)
- **GitHub Pages:** `https://<org>.github.io/<repo>/api/`

## UI-компоненти (Storybook)

Документація Angular-компонентів доступна:

- **Local:** `http://localhost:6006` (після `npm run storybook`)
- **GitHub Pages:** `https://<org>.github.io/<repo>/storybook/`

## Версійність

| Версія | Дата | Зміни |
|---|---|---|
| v1.0 | 2025-01-01 | Початковий реліз документації |
| v1.1 | 2025-01-01 | Додано OpenAPI, Storybook, CI/CD, DoD (ЛР-9) |
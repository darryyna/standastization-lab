# Definition of Done — Документація

**Версія:** v1.0  
**Дата:** 2025-01-01

> Definition of Done (DoD) визначає мінімально необхідний набір дій з документацією,
> без виконання яких задача вважається **незавершеною** та не може бути злита в `main`.

---

## 1. Типи змін та обов'язкові дії

| Тип зміни | Обов'язкові дії | Перевірка в CI |
|---|---|---|
| **Додано новий API-ендпоінт** | Додати path у `docs/api/openapi.yaml`; оновити `SDD.md` (таблиця ендпоінтів); оновити `Traceability Matrix` (якщо пов'язано з FR) | `spectral lint` ✅ |
| **Змінено request/response схему** | Оновити `components/schemas` у `openapi.yaml`; перегенерувати Swagger UI локально | `spectral lint` ✅ |
| **Breaking change в API** | Bump major-версії в `openapi.yaml` (`info.version`); оновити `CHANGELOG.md`; створити тег `v<major>.0.0` | `spectral lint` + manual review ✅ |
| **Додано новий UI-компонент** | Створити файл `*.stories.ts` з мінімум 2 stories (Default + альтернативний стан) | `build-storybook` ✅ |
| **Змінено поведінку UI-компонента** | Оновити існуючі stories або додати нову story для нового стану | `build-storybook` ✅ |
| **Нефункціональні зміни (рефакторинг)** | Перевірити, що існуючі stories та `openapi.yaml` досі валідні | `spectral lint` + `build-storybook` ✅ |
| **Зміна інфраструктури** | Оновити `ISD.md`; оновити `onboarding.md` (якщо змінились команди запуску) | `mkdocs build` ✅ |

---

## 2. Чеклист перед кожним Pull Request

### API-зміни

- [ ] `docs/api/openapi.yaml` містить актуальний опис нового/зміненого ендпоінта
- [ ] Схеми запиту та відповіді відповідають реальній реалізації
- [ ] Коди помилок (`4xx`, `5xx`) описані у `responses`
- [ ] `spectral lint docs/api/openapi.yaml` проходить без помилок
- [ ] `SDD.md` (секція 4) оновлено

### UI-зміни (Angular-компоненти)

- [ ] Для кожного нового компонента існує файл `*.stories.ts`
- [ ] Присутня story `Default` (базовий стан)
- [ ] Присутня мінімум одна альтернативна story (`Disabled`, `Loading`, `Error` тощо)
- [ ] `build-storybook` завершується без помилок
- [ ] ArgsTypes описують всі `@Input()` пропси

### Загальне

- [ ] `mkdocs build --strict` завершується без помилок
- [ ] Немає "битих" посилань у `.md`-файлах (`markdown-link-check`)
- [ ] При breaking change — версія в `openapi.yaml` оновлена

---

## 3. Критерії готовності (Acceptance Criteria)

### 3.1 OpenAPI специфікація

**Що має існувати:** файл `docs/api/openapi.yaml`  
**Де перевіряється:** CI job `validate` (Spectral lint)  
**Критерій:** lint завершується з кодом `0`, без `error`-рівня порушень

### 3.2 Swagger UI

**Що має існувати:** згенерований `site/api/index.html`  
**Де перевіряється:** CI job `build` (крок Build Swagger UI)  
**Критерій:** файл існує і завантажує `openapi.yaml` без помилок консолі

### 3.3 Storybook

**Що має існувати:** файл `*.stories.ts` для кожного публічного UI-компонента в `shared/ui/` та `features/*/ui/`  
**Де перевіряється:** CI job `build` (крок Build Storybook)  
**Критерій:** `build-storybook` завершується без помилок; мінімум 2 stories на компонент

### 3.4 MkDocs

**Що має існувати:** оновлені `.md`-файли в `docs/`  
**Де перевіряється:** CI job `build` (крок Build MkDocs)  
**Критерій:** `mkdocs build --strict` завершується з кодом `0`

### 3.5 Версіонування при breaking changes

**Що має існувати:** новий тег `v<major>.0.0` у Git; оновлено `info.version` в `openapi.yaml`  
**Де перевіряється:** ручна перевірка під час code review  
**Критерій:** тег присутній у репозиторії; стара версія документації доступна за `/v<old>/`

---

## 4. Блокери релізу

Наступні стани **блокують merge** у `main`:

| Блокер | Причина |
|---|---|
| `spectral lint` повертає `error` | API-контракт порушено — frontend не зможе коректно інтегруватись |
| `build-storybook` падає | UI-компонент не задокументований або зламаний |
| `mkdocs build --strict` падає | Документація містить помилки або "биті" посилання |
| Breaking change без bump версії | Споживачі API не будуть попереджені про несумісні зміни |

---

## 5. Зв'язок із вимогами

| Вимога | DoD-артефакт |
|---|---|
| [FR-01](architecture/SSD.md#fr-01-управління-кошиком) | `openapi.yaml`: `/cart`, `/products`; Story для компонента кошика |
| [FR-02](architecture/SSD.md#fr-02-оформлення-замовлення) | `openapi.yaml`: `POST /orders`; Story для форми оформлення |
| [FR-03](architecture/SSD.md#fr-03-відстеження-статусу-замовлення) | `openapi.yaml`: `PATCH /orders/{id}/status`; Story `OrderStatusBadge` |

---

> **Правило:** якщо хоча б один пункт чеклісту не виконаний — задача повертається на доопрацювання.  
> Документація є **частиною продукту**, а не додатковою активністю.
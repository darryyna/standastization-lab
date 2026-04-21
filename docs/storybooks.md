# UI Components

Документація компонентів спільної UI-бібліотеки (`src/app/shared/ui`).  
Компоненти використовуються в Angular-застосунку керування замовленнями.

> **Примітка:** Інтерактивна документація цих компонентів описана у Storybook-stories  
> (`button.stories.ts`, `order-status-badge.stories.ts`). Цей файл є статичним довідником.

---

## ButtonComponent

Базова кнопка дії. Підтримує три візуальні варіанти, стан вимкнення та стан завантаження.

### Props

| Prop | Тип | За замовч. | Опис |
|------|-----|-----------|------|
| `label` | `string` | — | Текст кнопки |
| `variant` | `'primary' \| 'secondary' \| 'danger'` | `'primary'` | Візуальний стиль |
| `disabled` | `boolean` | `false` | Вимикає кнопку та блокує клік |
| `loading` | `boolean` | `false` | Показує спінер замість тексту, блокує клік |

### Events

| Event | Тип | Опис |
|-------|-----|------|
| `(clicked)` | `EventEmitter<void>` | Спрацьовує при кліку (не спрацьовує якщо `disabled` або `loading`) |

### Стани

#### Default — primary
```html
<app-button
  label="Підтвердити замовлення"
  variant="primary"
></app-button>
```
<div style="display:inline-block;padding:8px 16px;background:#1a56db;color:#fff;border-radius:6px;font-size:13px;font-family:sans-serif">
  Підтвердити замовлення
</div>

Використовується для основної дії на сторінці. Наприклад: відправка `POST /api/v1/orders`.

---

#### Secondary
```html
<app-button
  label="Скасувати"
  variant="secondary"
></app-button>
```
<div style="display:inline-block;padding:8px 16px;background:transparent;color:#374151;border:1px solid #d1d5db;border-radius:6px;font-size:13px;font-family:sans-serif">
  Скасувати
</div>

Використовується для другорядних дій або скасування.

---

#### Danger
```html
<app-button
  label="Видалити замовлення"
  variant="danger"
></app-button>
```
<div style="display:inline-block;padding:8px 16px;background:#e24b4a;color:#fff;border-radius:6px;font-size:13px;font-family:sans-serif">
  Видалити замовлення
</div>

Використовується для деструктивних дій. Наприклад: `DELETE /api/v1/orders/{id}`.

---

#### Disabled
```html
<app-button
  label="Підтвердити замовлення"
  variant="primary"
  [disabled]="true"
></app-button>
```
<div style="display:inline-block;padding:8px 16px;background:#1a56db;color:#fff;border-radius:6px;font-size:13px;font-family:sans-serif;opacity:0.45">
  Підтвердити замовлення
</div>

Кнопка недоступна — наприклад, коли форма не пройшла валідацію або недостатньо товару на складі.

---

#### Loading
```html
<app-button
  label="Підтвердити замовлення"
  variant="primary"
  [loading]="true"
></app-button>
```
<div style="display:inline-block;padding:8px 16px;background:#1a56db;color:transparent;border-radius:6px;font-size:13px;font-family:sans-serif;position:relative;min-width:180px">
  Підтвердити замовлення
</div>

Стан очікування відповіді від API — наприклад, після відправки `POST /api/v1/orders`.  
Текст стає прихованим, замість нього відображається анімований спінер.

---

## OrderStatusBadgeComponent

Відображає поточний статус замовлення у вигляді кольорового бейджа.  
Відповідає функціональній вимозі **FR-03**.

### Props

| Prop | Тип | Опис |
|------|-----|------|
| `status` | `'NEW' \| 'PAID' \| 'PROCESSING' \| 'SHIPPED' \| 'DONE' \| 'CANCELLED'` | Статус із поля `status` у відповіді API |

### Ланцюжок статусів

```
NEW → PAID → PROCESSING → SHIPPED → DONE
                    ↓
                CANCELLED  (термінальний стан, з будь-якого кроку)
```

Після переходу в `CANCELLED` подальша зміна статусу неможлива.

### Всі стани

#### NEW
```html
<app-order-status-badge status="NEW"></app-order-status-badge>
```
<span style="display:inline-block;padding:3px 10px;background:#E6F1FB;color:#0C447C;border-radius:99px;font-size:12px;font-family:sans-serif;font-weight:500">NEW</span>

Замовлення створено, оплата ще не надійшла.

---

#### PAID
```html
<app-order-status-badge status="PAID"></app-order-status-badge>
```
<span style="display:inline-block;padding:3px 10px;background:#EAF3DE;color:#27500A;border-radius:99px;font-size:12px;font-family:sans-serif;font-weight:500">PAID</span>

Оплату підтверджено, очікує обробки.

---

#### PROCESSING
```html
<app-order-status-badge status="PROCESSING"></app-order-status-badge>
```
<span style="display:inline-block;padding:3px 10px;background:#FAEEDA;color:#633806;border-radius:99px;font-size:12px;font-family:sans-serif;font-weight:500">PROCESSING</span>

Замовлення в обробці на складі.

---

#### SHIPPED
```html
<app-order-status-badge status="SHIPPED"></app-order-status-badge>
```
<span style="display:inline-block;padding:3px 10px;background:#EEEDFE;color:#3C3489;border-radius:99px;font-size:12px;font-family:sans-serif;font-weight:500">SHIPPED</span>

Замовлення передано службі доставки.

---

#### DONE
```html
<app-order-status-badge status="DONE"></app-order-status-badge>
```
<span style="display:inline-block;padding:3px 10px;background:#E1F5EE;color:#085041;border-radius:99px;font-size:12px;font-family:sans-serif;font-weight:500">DONE</span>

Замовлення доставлено та завершено.

---

#### CANCELLED
```html
<app-order-status-badge status="CANCELLED"></app-order-status-badge>
```
<span style="display:inline-block;padding:3px 10px;background:#FCEBEB;color:#791F1F;border-radius:99px;font-size:12px;font-family:sans-serif;font-weight:500">CANCELLED</span>

Термінальний стан — замовлення скасоване. Зміна статусу після `CANCELLED` неможлива.

---

## Зв'язок зі Storybook

Повна інтерактивна документація цих компонентів реалізована у Storybook-stories:

| Файл | Компонент | Stories |
|------|-----------|---------|
| `button.stories.ts` | `ButtonComponent` | Default, Secondary, Danger, Disabled, Loading |
| `order-status-badge.stories.ts` | `OrderStatusBadgeComponent` | New, Paid, Processing, Shipped, Done, Cancelled, AllStatuses |

Storybook збирається автоматично в CI/CD pipeline при merge в `main`.  
Опис pipeline: [`ci-cd-docs.md`](./ci-cd-docs.md)
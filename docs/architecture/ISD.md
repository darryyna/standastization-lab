# ISD — Infrastructure Specification Document

**Версія:** v1.0  
**Дата:** 2025-01-01  
**Статус:** Затверджено

---

## 1. Середовище розгортання

Система розгортається у хмарному середовищі з використанням **Docker**-контейнерів. Оркестрація здійснюється через **Docker Compose** (dev/staging) або **Kubernetes** (production).

---

## 2. Інфраструктурні компоненти

| Компонент | Роль | Версія |
|---|---|---|
| **Nginx** | Reverse Proxy, SSL termination, балансувальник | 1.25 |
| **PostgreSQL** | Основна БД з автоматичним бекапуванням | 16 |
| **Redis** | Кешування запитів до каталогу | 7 |
| **Docker** | Контейнеризація сервісів | 24+ |

---

## 3. Docker Compose (dev)

```yaml
services:
  nginx:
    image: nginx:1.25
    ports: ["80:80", "443:443"]

  auth-service:
    build: ./auth-service
    environment:
      - DB_URL=postgres://...
      - JWT_SECRET=${JWT_SECRET}

  order-service:
    build: ./order-service

  catalog-service:
    build: ./catalog-service

  postgres:
    image: postgres:16
    volumes: [pgdata:/var/lib/postgresql/data]

  redis:
    image: redis:7
```

---

## 4. Масштабування

- **Горизонтальне:** при CPU > 70% автоматично запускаються нові інстанси сервісів.
- **Вертикальне:** не використовується як основна стратегія.
- **Кешування:** Redis знижує навантаження на PostgreSQL для read-heavy запитів каталогу.

---

## 5. Вимоги до доступності

Відповідно до [NFR-02 в SSD](SSD.md#3-нефункціональні-вимоги): система має забезпечувати **99.8% SLA**.

- Налаштовано health-check ендпоінти для кожного сервісу: `GET /health`
- Nginx автоматично виключає нездорові інстанси з ротації

---

## 6. Безпека інфраструктури

- Увесь трафік шифрується через **HTTPS** (TLS 1.3).
- Секрети зберігаються у змінних середовища (`.env`), не в репозиторії.
- Бекапи PostgreSQL виконуються автоматично щодоби.
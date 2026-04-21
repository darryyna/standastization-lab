# Swagger UI — Інтерактивна документація API

Нижче відображається **Swagger UI** — інтерактивний інтерфейс для перегляду та тестування API без використання сторонніх клієнтів.

!!! tip "Як використовувати"
1. Розгорніть потрібний endpoint, натиснувши на нього
2. Натисніть **Try it out** для активації форми запиту
3. Заповніть параметри та натисніть **Execute**
4. Результат відобразиться у секції **Responses**

!!! info "Авторизація"
Для захищених endpoint'ів натисніть кнопку **Authorize 🔒** та введіть JWT токен у форматі: `Bearer <ваш_токен>`

<div id="swagger-ui-container"></div>

<link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5.17.14/swagger-ui.css" />

<style>
  /* Інтеграція Swagger UI у тему MkDocs Material */
  #swagger-ui-container {
    margin: 1.5rem 0;
    border: 1px solid var(--md-default-fg-color--lightest, #e0e0e0);
    border-radius: 8px;
    overflow: hidden;
  }

  .swagger-ui .topbar {
    display: none !important;
  }

  .swagger-ui .info {
    margin: 20px 0 10px 0;
  }

  .swagger-ui .info .title {
    font-family: var(--md-text-font, inherit);
    color: var(--md-default-fg-color, #1a1a1a);
  }

  .swagger-ui .scheme-container {
    background: var(--md-default-bg-color, #fff);
    box-shadow: none;
    border-bottom: 1px solid var(--md-default-fg-color--lightest, #e0e0e0);
    padding: 10px 20px;
  }

  .swagger-ui .opblock-tag {
    color: var(--md-default-fg-color, #1a1a1a);
    border-bottom: 1px solid var(--md-default-fg-color--lightest, #e0e0e0);
  }

  .swagger-ui .opblock .opblock-summary-description {
    font-family: var(--md-text-font, inherit);
  }

  .swagger-ui select,
  .swagger-ui input[type=text],
  .swagger-ui textarea {
    border-color: var(--md-default-fg-color--lightest, #e0e0e0);
  }

  /* Адаптація для темної теми MkDocs */
  [data-md-color-scheme="slate"] .swagger-ui .topbar {
    display: none !important;
  }

  [data-md-color-scheme="slate"] .swagger-ui,
  [data-md-color-scheme="slate"] .swagger-ui .info .title,
  [data-md-color-scheme="slate"] .swagger-ui .opblock-tag,
  [data-md-color-scheme="slate"] .swagger-ui p,
  [data-md-color-scheme="slate"] .swagger-ui li,
  [data-md-color-scheme="slate"] .swagger-ui h1,
  [data-md-color-scheme="slate"] .swagger-ui h2,
  [data-md-color-scheme="slate"] .swagger-ui h3,
  [data-md-color-scheme="slate"] .swagger-ui h4,
  [data-md-color-scheme="slate"] .swagger-ui h5,
  [data-md-color-scheme="slate"] .swagger-ui label,
  [data-md-color-scheme="slate"] .swagger-ui .parameter__name,
  [data-md-color-scheme="slate"] .swagger-ui .parameter__type,
  [data-md-color-scheme="slate"] .swagger-ui .response-col_status,
  [data-md-color-scheme="slate"] .swagger-ui table thead tr th,
  [data-md-color-scheme="slate"] .swagger-ui .opblock-description-wrapper p {
    color: #e0e0e0 !important;
  }

  [data-md-color-scheme="slate"] .swagger-ui .opblock,
  [data-md-color-scheme="slate"] .swagger-ui .model-box,
  [data-md-color-scheme="slate"] .swagger-ui .scheme-container {
    background: #2d2d2d !important;
    border-color: #444 !important;
  }

  [data-md-color-scheme="slate"] .swagger-ui .opblock .opblock-section-header {
    background: #383838 !important;
  }

  [data-md-color-scheme="slate"] .swagger-ui input[type=text],
  [data-md-color-scheme="slate"] .swagger-ui textarea,
  [data-md-color-scheme="slate"] .swagger-ui select {
    background: #333 !important;
    color: #e0e0e0 !important;
    border-color: #555 !important;
  }
</style>

<script src="https://unpkg.com/swagger-ui-dist@5.17.14/swagger-ui-bundle.js"></script>
<script src="https://unpkg.com/swagger-ui-dist@5.17.14/swagger-ui-standalone-preset.js"></script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    // Шлях до openapi.yaml відносно кореня site/
    const specUrl = window.location.origin +
      window.location.pathname.replace(/swagger\/?$/, "").replace(/\/$/, "") +
      "/../openapi.yaml";

    // Fallback: пробуємо відносний шлях
    const relativeSpecUrl = "../openapi.yaml";

    SwaggerUIBundle({
      url: relativeSpecUrl,
      dom_id: "#swagger-ui-container",
      deepLinking: true,
      presets: [
        SwaggerUIBundle.presets.apis,
        SwaggerUIStandalonePreset
      ],
      plugins: [
        SwaggerUIBundle.plugins.DownloadUrl
      ],
      layout: "StandaloneLayout",
      defaultModelsExpandDepth: 1,
      defaultModelExpandDepth: 1,
      docExpansion: "list",
      filter: true,
      showExtensions: true,
      showCommonExtensions: true,
      tryItOutEnabled: false,
      requestInterceptor: (request) => {
        return request;
      },
      onComplete: () => {
        console.log("Swagger UI завантажено успішно");
      }
    });
  });
</script>

---

## Генерація Swagger UI з коду

### Метод 1 — Swagger UI Distribution (поточний підхід)

Специфікація `openapi.yaml` зберігається у `docs/api/` та публікується разом із Swagger UI через CI/CD pipeline.

**Скрипт збірки** `scripts/build-swagger-ui.js`:

```javascript
const fs = require('fs');
const path = require('path');

const swaggerUiDist = path.dirname(require.resolve('swagger-ui-dist'));
const outputDir = path.join(__dirname, '..', 'site', 'api');

// Копіюємо файли Swagger UI
fs.mkdirSync(outputDir, { recursive: true });

const filesToCopy = [
  'swagger-ui.css',
  'swagger-ui-bundle.js',
  'swagger-ui-standalone-preset.js',
  'favicon-32x32.png'
];

filesToCopy.forEach(file => {
  fs.copyFileSync(
    path.join(swaggerUiDist, file),
    path.join(outputDir, file)
  );
});

// Копіюємо специфікацію
fs.copyFileSync(
  path.join(__dirname, '..', 'docs', 'api', 'openapi.yaml'),
  path.join(outputDir, 'openapi.yaml')
);

console.log('✅ Swagger UI зібрано у site/api/');
```

**Встановлення залежності:**

```bash
npm install --save-dev swagger-ui-dist
```

### Метод 2 — Swagger Editor (валідація)

Для локальної валідації специфікації перед комітом:

```bash
# Запустити Swagger Editor локально
docker run -p 8080:8080 \
  -e SWAGGER_FILE=/api/openapi.yaml \
  -v $(pwd)/docs/api:/api \
  swaggerapi/swagger-editor
```

Після запуску відкрити: [http://localhost:8080](http://localhost:8080)

### Метод 3 — Автоматична валідація в CI

Вже налаштовано у `.github/workflows/docs.yml`:

```yaml
- name: Validate OpenAPI
  run: npx @stoplight/spectral-cli lint docs/api/openapi.yaml
```

### Метод 4 (опційно) — Генерація клієнтського SDK

```bash
# Встановити OpenAPI Generator
npm install @openapitools/openapi-generator-cli -g

# Генерація TypeScript-клієнта для Angular
openapi-generator-cli generate \
  -i docs/api/openapi.yaml \
  -g typescript-angular \
  -o src/app/core/api-client \
  --additional-properties=npmName=@order-mgmt/api-client,supportsES6=true

# Після генерації у src/app/core/api-client/ з'являться:
# - OrdersService, AuthService, CatalogService
# - Типізовані моделі (Order, Product, Cart, тощо)
# - HttpClient interceptors
```

---

## Посилання

- [Raw OpenAPI Specification](openapi.yaml) — завантажити `openapi.yaml`
- [Swagger Editor Online](https://editor.swagger.io) — вставити специфікацію для редагування
- [Stoplight Studio](https://stoplight.io/studio) — десктопний редактор OpenAPI
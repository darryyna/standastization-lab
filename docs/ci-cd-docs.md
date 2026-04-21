# Documentation CI/CD Pipeline

**Версія:** v1.0  
**Дата:** 2025-01-01

---

## 1. Артефакти документації

| Артефакт | Інструмент | Вихідний каталог |
|---|---|---|
| API-документація | Swagger UI (з `openapi.yaml`) | `site/api/` |
| UI-документація | Storybook | `site/storybook/` |
| Загальний сайт документації | MkDocs Material | `site/` |

---

## 2. Тригери генерації

| Тригер | Дії |
|---|---|
| `push` у `feature/*` або `fix/*` | Валідація OpenAPI + збірка без публікації |
| `pull_request` → `main` або `develop` | Валідація + повна збірка + preview-деплой (PR-comment) |
| `merge` у `main` | Повна збірка + публікація на GitHub Pages |
| `tag` (`v*.*.*`) | Збірка + публікація + версіювання документації |

---

## 3. Pipeline — послідовність кроків

```
┌─────────────────────────────────────────────────────────────┐
│  Trigger: merge into main / version tag                      │
└──────────────────────────┬──────────────────────────────────┘
                           │
              ┌────────────▼────────────┐
              │   1. VALIDATE           │
              │   • Lint OpenAPI YAML   │
              │   • spectral lint       │
              │   • Check broken links  │
              └────────────┬────────────┘
                           │
              ┌────────────▼────────────┐
              │   2. BUILD              │
              │   • swagger-ui-dist     │
              │   • ng run storybook    │
              │   • mkdocs build        │
              └────────────┬────────────┘
                           │
              ┌────────────▼────────────┐
              │   3. TEST               │
              │   • Storybook smoke     │
              │   • MkDocs link check   │
              └────────────┬────────────┘
                           │
              ┌────────────▼────────────┐
              │   4. PUBLISH            │
              │   • GitHub Pages deploy │
              │   • Update version tag  │
              └─────────────────────────┘
```

### Детальний опис кроків

#### Крок 1 — Validate

```yaml
- name: Validate OpenAPI specification
  run: npx @stoplight/spectral-cli lint docs/api/openapi.yaml --ruleset .spectral.yaml

- name: Check documentation links
  run: npx markdown-link-check docs/**/*.md
```

#### Крок 2 — Build

```yaml
- name: Build Swagger UI
  run: |
    cp docs/api/openapi.yaml node_modules/swagger-ui-dist/
    cp -r node_modules/swagger-ui-dist site/api/

- name: Build Storybook
  run: npx ng run order-management:build-storybook --output-dir site/storybook

- name: Build MkDocs
  run: mkdocs build --strict
```

#### Крок 3 — Publish (тільки при merge в `main` або тезі)

```yaml
- name: Deploy to GitHub Pages
  uses: peaceiris/actions-gh-pages@v3
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    publish_dir: ./site
```

---

## 4. Повний GitHub Actions workflow

```yaml
# .github/workflows/docs.yml
name: Documentation

on:
  push:
    branches: [main, 'feature/**', 'fix/**']
  pull_request:
    branches: [main, develop]

jobs:
  validate:
    name: Validate
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - run: npm ci

      - name: Validate OpenAPI
        run: npx @stoplight/spectral-cli lint docs/api/openapi.yaml

      - name: Check markdown links
        run: npx markdown-link-check docs/**/*.md --config .mlc.json

  build:
    name: Build Documentation
    runs-on: ubuntu-latest
    needs: validate
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - uses: actions/setup-python@v5
        with:
          python-version: '3.12'

      - run: npm ci
      - run: pip install mkdocs-material

      - name: Build Swagger UI
        run: |
          mkdir -p site/api
          cp docs/api/openapi.yaml site/api/
          node scripts/build-swagger-ui.js

      - name: Build Storybook
        run: npx ng run order-management:build-storybook --output-dir site/storybook

      - name: Build MkDocs
        run: mkdocs build --strict

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: site/

  deploy:
    name: Deploy to GitHub Pages
    runs-on: ubuntu-latest
    needs: build
    if: github.ref == 'refs/heads/main'
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v4
```

---

## 5. Структура URL на GitHub Pages

```
https://<org>.github.io/<repo>/
│
├── index.html                  ← MkDocs головна сторінка
├── architecture/               ← SSD, SDD, ISD
├── quality/                    ← Test Strategy, Traceability Matrix
├── developer/                  ← Onboarding
│
├── api/                        ← Swagger UI
│   ├── index.html              ← Інтерактивна документація API
│   └── openapi.yaml            ← Raw специфікація
│
└── storybook/                  ← Storybook
    └── index.html              ← UI-компоненти
```

---

## 6. Версіонування документації

### Відповідність версій

| Версія продукту | Версія документації | Гілка / Тег |
|---|---|---|
| v1.0.0 | docs/v1.0 | `v1.0.0` |
| v1.1.0 | docs/v1.1 | `v1.1.0` |
| v2.0.0 | docs/v2.0 | `v2.0.0` |

### Правила версіонування

- **Patch (`v1.0.x`)** — виправлення в документації без змін API: оновлення `openapi.yaml` patch-версія, без нової гілки документації.
- **Minor (`v1.x.0`)** — нові ендпоінти або нові компоненти: оновлення `openapi.yaml` minor-версія, оновлення `info.version`.
- **Major (`vX.0.0`)** — breaking changes в API: нова major-версія документації, стара версія зберігається за URL `/vX-1/`.

### OpenAPI versioning

```yaml
# При breaking change обов'язково оновити:
info:
  version: 2.0.0   # ← major bump
```

### MkDocs versioning (mike)

```bash
# Публікація нової версії
mike deploy --push --update-aliases 1.1 latest
mike set-default --push latest
```
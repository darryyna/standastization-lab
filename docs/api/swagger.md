# API Reference

<div id="swagger-ui"></div>

<link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css"/>
<script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
<script>
window.addEventListener('DOMContentLoaded', function() {
  SwaggerUIBundle({
    spec: {
      "openapi": "3.0.3",
      "info": {
        "title": "Order Management System API",
        "version": "1.0.0"
      },
      "servers": [
        { "url": "http://localhost/api/v1", "description": "Local development" }
      ],
      "paths": {
        "/auth/login": {
          "post": {
            "tags": ["Auth"],
            "summary": "Авторизація користувача",
            "security": [],
            "requestBody": {
              "required": true,
              "content": {
                "application/json": {
                  "schema": {
                    "type": "object",
                    "required": ["email","password"],
                    "properties": {
                      "email": { "type": "string", "format": "email" },
                      "password": { "type": "string", "minLength": 8 }
                    }
                  }
                }
              }
            },
            "responses": {
              "200": { "description": "Успішна авторизація" },
              "401": { "description": "Невірні дані" }
            }
          }
        },
        "/orders": {
          "get": {
            "tags": ["Orders"],
            "summary": "Список замовлень",
            "security": [{ "bearerAuth": [] }],
            "parameters": [
              { "name": "status", "in": "query", "schema": { "type": "string", "enum": ["NEW","PAID","PROCESSING","SHIPPED","DONE","CANCELLED"] } },
              { "name": "page", "in": "query", "schema": { "type": "integer", "default": 1 } },
              { "name": "limit", "in": "query", "schema": { "type": "integer", "default": 20 } }
            ],
            "responses": {
              "200": { "description": "Список замовлень" },
              "401": { "description": "Unauthorized" }
            }
          },
          "post": {
            "tags": ["Orders"],
            "summary": "Створити замовлення (FR-02)",
            "security": [{ "bearerAuth": [] }],
            "requestBody": {
              "required": true,
              "content": {
                "application/json": {
                  "schema": {
                    "type": "object",
                    "required": ["paymentMethod","deliveryMethod"],
                    "properties": {
                      "paymentMethod": { "type": "string", "enum": ["CARD","CASH_ON_DELIVERY"] },
                      "deliveryMethod": { "type": "string", "enum": ["COURIER","PICKUP","POSTAL"] },
                      "deliveryAddress": { "type": "string" }
                    }
                  }
                }
              }
            },
            "responses": {
              "201": { "description": "Замовлення створено" },
              "400": { "description": "Кошик порожній" },
              "401": { "description": "Unauthorized" }
            }
          }
        },
        "/orders/{id}": {
          "get": {
            "tags": ["Orders"],
            "summary": "Отримати замовлення за ID (FR-03)",
            "security": [{ "bearerAuth": [] }],
            "parameters": [{ "name": "id", "in": "path", "required": true, "schema": { "type": "string", "format": "uuid" } }],
            "responses": {
              "200": { "description": "Замовлення знайдено" },
              "404": { "description": "Не знайдено" }
            }
          }
        },
        "/orders/{id}/status": {
          "patch": {
            "tags": ["Orders"],
            "summary": "Змінити статус замовлення (FR-03)",
            "security": [{ "bearerAuth": [] }],
            "parameters": [{ "name": "id", "in": "path", "required": true, "schema": { "type": "string", "format": "uuid" } }],
            "requestBody": {
              "required": true,
              "content": {
                "application/json": {
                  "schema": {
                    "type": "object",
                    "required": ["status"],
                    "properties": {
                      "status": { "type": "string", "enum": ["NEW","PAID","PROCESSING","SHIPPED","DONE","CANCELLED"] }
                    }
                  }
                }
              }
            },
            "responses": {
              "200": { "description": "Статус оновлено" },
              "400": { "description": "Недопустимий перехід" },
              "403": { "description": "Forbidden" }
            }
          }
        },
        "/products": {
          "get": {
            "tags": ["Catalog"],
            "summary": "Список товарів (FR-01)",
            "parameters": [
              { "name": "search", "in": "query", "schema": { "type": "string" } },
              { "name": "page", "in": "query", "schema": { "type": "integer", "default": 1 } },
              { "name": "limit", "in": "query", "schema": { "type": "integer", "default": 20 } }
            ],
            "responses": { "200": { "description": "Список товарів" } }
          }
        },
        "/cart": {
          "get": {
            "tags": ["Catalog"],
            "summary": "Отримати кошик (FR-01)",
            "security": [{ "bearerAuth": [] }],
            "responses": {
              "200": { "description": "Поточний кошик" },
              "401": { "description": "Unauthorized" }
            }
          },
          "post": {
            "tags": ["Catalog"],
            "summary": "Додати товар до кошика (FR-01)",
            "security": [{ "bearerAuth": [] }],
            "requestBody": {
              "required": true,
              "content": {
                "application/json": {
                  "schema": {
                    "type": "object",
                    "required": ["productId","quantity"],
                    "properties": {
                      "productId": { "type": "string", "format": "uuid" },
                      "quantity": { "type": "integer", "minimum": 1 }
                    }
                  }
                }
              }
            },
            "responses": {
              "200": { "description": "Кошик оновлено" },
              "400": { "description": "Недостатньо товару" },
              "404": { "description": "Товар не знайдено" }
            }
          }
        },
        "/cart/{productId}": {
          "delete": {
            "tags": ["Catalog"],
            "summary": "Видалити товар з кошика (FR-01)",
            "security": [{ "bearerAuth": [] }],
            "parameters": [{ "name": "productId", "in": "path", "required": true, "schema": { "type": "string", "format": "uuid" } }],
            "responses": {
              "200": { "description": "Товар видалено" },
              "404": { "description": "Не знайдено" }
            }
          }
        },
        "/auth/register": {
          "post": {
            "tags": ["Auth"],
            "summary": "Реєстрація нового користувача",
            "security": [],
            "requestBody": {
              "required": true,
              "content": {
                "application/json": {
                  "schema": {
                    "type": "object",
                    "required": ["email","password","name"],
                    "properties": {
                      "email": { "type": "string", "format": "email" },
                      "password": { "type": "string", "minLength": 8 },
                      "name": { "type": "string", "minLength": 2 }
                    }
                  }
                }
              }
            },
            "responses": {
              "201": { "description": "Користувача створено" },
              "409": { "description": "Email вже зайнятий" }
            }
          }
        }
      },
      "components": {
        "securitySchemes": {
          "bearerAuth": { "type": "http", "scheme": "bearer", "bearerFormat": "JWT" }
        }
      },
      "tags": [
        { "name": "Auth", "description": "Автентифікація та реєстрація" },
        { "name": "Orders", "description": "Управління замовленнями (FR-02, FR-03)" },
        { "name": "Catalog", "description": "Каталог товарів та кошик (FR-01)" }
      ]
    },
    dom_id: '#swagger-ui',
    presets: [SwaggerUIBundle.presets.apis, SwaggerUIBundle.SwaggerUIStandalonePreset],
    layout: 'BaseLayout',
    deepLinking: true,
    tryItOutEnabled: false,
    defaultModelsExpandDepth: 1,
    docExpansion: 'list'
  });
});
</script>
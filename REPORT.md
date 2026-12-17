# ЛАБОРАТОРНАЯ РАБОТА №1

## Развертывание базовой инфраструктуры в облачной платформе

---

## 1. Титульный лист

| | |
|---|---|
| **Учебное заведение** | ______________________________ |
| **Дисциплина** | ______________________________ |
| **Лабораторная работа №1** | Развертывание базовой инфраструктуры в облачной платформе |
| **Выполнил** | Гречушкин Владислав |
| **Группа** | ______________ |
| **Проверил** | ______________ |
| **Город, год** | ________________, 2026 |

---

## 2. Цель лабораторной работы

Практическое освоение методологии применения облачных платформ веб-служб уровня
PaaS (Platform as a Service), приобретение навыков сквозного развертывания
динамических серверных приложений из систем контроля версий.

---

## 3. Индивидуальное задание

Разработать простейшее серверное приложение и развернуть его в облаке Render.com
в виде динамического сервиса (Web Service), настроив команды сборки и запуска.

**Реализация:**

- **Стек:** Node.js + Express (фреймворк для веб-приложений).
- **Сервис:** `lab1-paas-service` — простейший HTTP-сервис, отдающий JSON.
- **Порт:** берётся из переменной окружения `PORT` (требование PaaS),
  локально по умолчанию `3000`.
- **Конечная точка:** `GET /` → JSON-объект с информацией о сервисе,
  статусом, сообщением, меткой времени (ISO 8601) и именем endpoint.
- **Команды:** сборка `npm install`, запуск `npm start`.

---

## 4. Результат выполнения

### 4.1 Исходный код

**`index.js`**

```js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    service: 'lab1-paas-service',
    status: 'ok',
    message: 'Hello from Render PaaS!',
    timestamp: new Date().toISOString(),
    endpoint: '/'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
```

**`package.json`**

```json
{
  "name": "lab1-paas-service",
  "version": "1.0.0",
  "description": "Simple PaaS web service for lab work #1",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "node index.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
```

**`render.yaml`** (Blueprint для деплоя в один клик)

```yaml
services:
  - type: web
    name: lab1-paas-service
    runtime: node
    plan: free
    buildCommand: npm install
    startCommand: npm start
    autoDeploy: true
```

### 4.2 Локальная проверка

```bash
$ npm install
$ npm start
Server running on port 3000

$ curl http://localhost:3000/
{"service":"lab1-paas-service","status":"ok","message":"Hello from Render PaaS!",
 "timestamp":"2026-12-17T12:25:23.739Z","endpoint":"/"}
```

### 4.3 Публикация исходного кода (GitHub)

Публичный репозиторий: <https://github.com/2dollar2dollar/lab1-paas-service>

Скриншот страницы репозитория на GitHub:

> **СКРИНШОТ 1** — страница репозитория
> `https://github.com/2dollar2dollar/lab1-paas-service` (вставить сюда)

### 4.4 Настройка облачного деплоя (Render.com)

1. Регистрация на <https://render.com> через GitHub-аккаунт.
2. **New → Blueprint** (или **New → Web Service**) → выбрать репозиторий
   `2dollar2dollar/lab1-paas-service`.
3. Параметры сервиса:

   | Параметр | Значение |
   |---|---|
   | Name | `lab1-paas-service` |
   | Language / Runtime | Node |
   | Instance Type | Free |
   | Build Command | `npm install` |
   | Start Command | `npm start` |
   | Branch | `main` |
   | Auto-Deploy | Yes |

4. **Create Web Service** → дождаться успешного завершения логов сборки
   (`Your service is live 🎉`).

Скриншоты:

> **СКРИНШОТ 2** — настройки Web Service (Build Command / Start Command)
> (вставить сюда)

> **СКРИНШОТ 3** — логи успешной сборки и деплоя
> (вставить сюда)

### 4.5 Проверка развёрнутого сервиса

Публичный URL сервиса: **https://________________.onrender.com**

> ВАЖНО: вставить фактический URL, выданный Render после деплоя.

```bash
$ curl https://________________.onrender.com/
{"service":"lab1-paas-service","status":"ok","message":"Hello from Render PaaS!",
 "timestamp":"...","endpoint":"/"}
```

> **СКРИНШОТ 4** — ответ `GET /` в браузере по публичному URL Render
> (вставить сюда)

### 4.6 Вывод

В ходе лабораторной работы разработано простейшее серверное приложение на
Node.js/Express с конечной точкой `GET /`, возвращающей JSON. Исходный код
опубликован в публичном репозитории GitHub. Приложение развёрнуто в облачной
PaaS-платформе Render.com как динамический Web Service с командами сборки
`npm install` и запуска `npm start`. Сервис доступен по публичному HTTPS-URL и
корректно отвечает на запрос `GET /`.

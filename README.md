# frontOps1 — учебный Node.js-сервис в Docker

## Цель репозитория

Репозиторий создан для **выполнения учебного задания по DevOps/контейнеризации**: подготовить небольшое Node.js-приложение, упаковать его в Docker-образ, описать запуск через Docker Compose и развернуть сервис на удалённом сервере с публичным доступом из интернета.

## Какая задача решается

Нужно было закрыть набор **функциональных и инфраструктурных требований**:

| Требование | Как реализовано |
|------------|-----------------|
| HTTP-приложение на Node.js | Сервер на [Express](https://expressjs.com/) |
| Минимум один **GET** по пути **`/`** | Отдаётся HTML-страница с подтверждением работы |
| Контейнеризация (Docker) | `Dockerfile`, образ публикуется в Docker Hub |
| Описание через **Docker Compose** | `docker-compose.yml` |
| Доступность из сети | Слушание `0.0.0.0`, маппинг порта в Compose |

Дополнительно для удобства проверки и мониторинга добавлены эндпоинты **`/health`** и **`/api/info`**.

## Структура репозитория

```text
frontOps1/
├── src/
│   └── server.js      # Express: маршруты, запуск на PORT (по умолчанию 3000)
├── package.json       # Зависимости и скрипты npm
├── package-lock.json  # Фиксированные версии зависимостей (для reproducible build)
├── Dockerfile         # Сборка production-образа (Node 20 Alpine, non-root user)
├── docker-compose.yml # Сервис `web`, проброс порта, переменные IMAGE / HOST_PORT
├── .dockerignore      # Исключения для контекста сборки Docker
├── .gitignore
└── README.md
```

**Как всё связано:** `server.js` поднимает один процесс Express и регистрирует маршруты. `Dockerfile` копирует код и `node_modules` из стадии установки зависимостей и запускает `node src/server.js`. `docker-compose.yml` собирает образ локально **или** подставляет готовый тег с Docker Hub через переменную `IMAGE`, пробрасывает порт хоста (`HOST_PORT`) на порт контейнера `3000`.

## Запуск и проверка

### Локально без Docker

Требуется Node.js **18+**.

```bash
npm install
npm start
```

Сервер слушает `http://localhost:3000` (если не задан `PORT`).

### Локально через Docker Compose

```bash
docker compose up --build
```

По умолчанию приложение: `http://localhost:3000`. Порт снаружи можно сменить:

```bash
HOST_PORT=8080 docker compose up --build
```

### Образ из Docker Hub на сервере

После публикации образа (пример: `YOUR_USER/frontops-hw-server:latest`):

```bash
export IMAGE=YOUR_USER/frontops-hw-server:latest
export HOST_PORT=80
docker compose pull
docker compose up -d
```

Убедитесь, что в firewall / security group открыт выбранный порт.

### Как проверить, что всё работает

1. **Корневой путь (обязательное требование)** — в браузере или через curl:
   ```bash
   curl -sS http://localhost:3000/ | head
   ```
   Ожидается HTML с заголовком «Приложение работает».

2. **Дополнительные GET-эндпоинты:**
   ```bash
   curl -sS http://localhost:3000/health
   curl -sS http://localhost:3000/api/info
   ```
   Ожидается JSON (`status`, `uptime` и т.д.).

3. После деплоя на ВМ — замените `localhost` на **публичный IP** и порт из задания.

---

Синтаксис разметки README соответствует возможностям GitHub: [Basic writing and formatting syntax](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax).

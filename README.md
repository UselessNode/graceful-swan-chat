# P2P Chat Application

## Описание

P2P Chat - это приложение для обмена сообщениями в реальном времени с использованием WebSocket технологии. Проект состоит из серверной части на Go и клиентского интерфейса на JavaScript.

## Скриншоты

![Preview](Preview.png)

<img width="673" height="762" alt="Preview" src="https://github.com/user-attachments/assets/1394a434-a8a7-417a-9e7b-b15d7ffeecfd" />

## Стек технологий

### Сервер (P2P)
- **Язык**: Go 1.25.6
- **Фреймворки и библиотеки**:
  - [gorilla/websocket](https://github.com/gorilla/websocket) - для WebSocket соединений
  - [charmbracelet/bubbletea](https://github.com/charmbracelet/bubbletea) - для TUI
  - [charmbracelet/lipgloss](https://github.com/charmbracelet/lipgloss) - для стилизации TUI

### Клиент
- **Язык**: JavaScript/Node.js
- **Фреймворки и библиотеки**:
  - Express.js 5.2.1 - для веб-сервера
  - WebSocket (ws) 8.19.0 - для соединения с сервером
  - Inquirer 13.3.0 - для интерактивного интерфейса

## Установка и запуск

### Предварительные требования

- Go 1.25.6 или выше
- Node.js 18.x или выше
- npm или yarn

### Запуск сервера (Go)

1. Установите зависимости:
   ```bash
   go mod download
   ```

2. Запустите сборку:
   ```bash
   go build
   ```
3. Запустите скомпилированный исполняемый файл в консоли
   ```bash
   .\p2pchat
   ```
4. Сервер будет доступен на порту 8080 по умолчанию

### Запуск клиента (JavaScript)

1. Установите зависимости:
   ```bash
   npm install
   ```

2. Запустите клиент:
   ```bash
   node client.js
   ```

## Использование

1. Запустите сервер (как описано выше)
2. Запустите клиентское приложение либо веб-клиент на GitPages `https://uselessnode.github.io/graceful-swan-chat/public/`
3. Подключитесь к WebSocket серверу по адресу: `ws://localhost:8080/ws` либо введие домен в случае ngrok/

## Лицензия

Проект распространяется под лицензией ISC (указано в package.json клиента).


// Проверка текущей страницы
const isChatPage = window.location.pathname.includes("chat.html");

// Инициализация при загрузке
document.addEventListener("DOMContentLoaded", () => {
  if (isChatPage) {
    initChat();
  } else {
    initLogin();
  }
});

// === Страница входа ===
function initLogin() {
  const form = document.getElementById("loginForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const server = document.getElementById("server").value.trim();

    if (!username) return;

    // Сохраняем данные в sessionStorage
    sessionStorage.setItem("username", username);
    sessionStorage.setItem("server", server);

    // Переходим в чат
    window.location.href = "chat.html";
  });
}

// === Страница чата ===
let ws = null;
let myUsername = "";

function initChat() {
  const username = sessionStorage.getItem("username");
  const server = sessionStorage.getItem("server");

  if (!username || !server) {
    window.location.href = "index.html";
    return;
  }

  myUsername = username;

  // Отображаем имя пользователя
  document.getElementById("userDisplay").textContent = username;

  // Кнопка выхода
  document.getElementById("logoutBtn").addEventListener("click", () => {
    if (ws) ws.close();
    sessionStorage.clear();
    window.location.href = "index.html";
  });

  // Форма отправки сообщений
  const form = document.getElementById("messageForm");
  const input = document.getElementById("messageInput");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text || !ws) return;

    ws.send(
      JSON.stringify({
        source: username,
        content: text,
      }),
    );

    // Добавляем своё сообщение в чат локально (пока сервер не подтвердит)
    addMessage(username, text, true);
    input.value = "";
  });

  // Подключение к WebSocket
  connectWebSocket(server, username);
}

function connectWebSocket(server, username) {
  const status = document.getElementById("status");
  const statusText = document.getElementById("statusText");

  const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
  const wsUrl = `${protocol}//${server}/ws`;

  ws = new WebSocket(wsUrl);

  ws.onopen = () => {
    status.classList.add("connected");
    status.classList.remove("disconnected");
    statusText.textContent = "Подключено";
  };

  ws.onclose = () => {
    status.classList.add("disconnected");
    status.classList.remove("connected");
    statusText.textContent = "Отключено";

    // Попытка переподключения через 3 секунды
    setTimeout(() => {
      if (window.location.pathname.includes("chat.html")) {
        connectWebSocket(server, username);
      }
    }, 3000);
  };

  ws.onerror = () => {
    statusText.textContent = "Ошибка подключения";
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);

      // Обработка системных сообщений
      if (data.type === "system") {
        if (data.content === "CLEAR_CHAT") {
          // Очистка чата
          const messagesDiv = document.getElementById("messages");
          messagesDiv.innerHTML = "";
          addSystemMessage(
            data.source,
            data.content === "CLEAR_CHAT"
              ? "Чат очищен администратором"
              : data.content,
          );
        } else {
          addSystemMessage(data.source, data.content);
        }
        return;
      }

      // Обработка ошибок (например, мут)
      if (data.type === "error") {
        addErrorMessage(data.source, data.content);
        return;
      }

      // Обычное сообщение чата
      // Проверяем, это наше сообщение или от другого пользователя
      const isOwn = data.source === myUsername;
      addMessage(data.source, data.content, isOwn);
    } catch (e) {
      console.error("Ошибка парсинга сообщения:", e);
    }
  };
}

function addMessage(sender, content, isOwn) {
  const messagesDiv = document.getElementById("messages");

  const msgDiv = document.createElement("div");
  msgDiv.className = "message" + (isOwn ? " own" : "");

  msgDiv.innerHTML = `
    <div class="sender">${escapeHtml(sender)}</div>
    <div class="content">${escapeHtml(content)}</div>
  `;

  messagesDiv.appendChild(msgDiv);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function addSystemMessage(sender, content) {
  const messagesDiv = document.getElementById("messages");

  const msgDiv = document.createElement("div");
  msgDiv.className = "message system";

  msgDiv.innerHTML = `
    <div class="content">⚡ ${escapeHtml(content)}</div>
  `;

  messagesDiv.appendChild(msgDiv);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function addErrorMessage(sender, content) {
  const messagesDiv = document.getElementById("messages");

  const msgDiv = document.createElement("div");
  msgDiv.className = "message error";

  msgDiv.innerHTML = `
    <div class="content">❌ ${escapeHtml(content)}</div>
  `;

  messagesDiv.appendChild(msgDiv);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

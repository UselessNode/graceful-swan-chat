const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Раздача статических файлов из папки public
app.use(express.static(path.join(__dirname, "public")));

// Перенаправление с корня на index.html
app.get("/", (req, res) => {
  res.redirect("/index.html");
});

app.listen(PORT, () => {
  console.log(`Клиент доступен по адресу: http://localhost:${PORT}`);
  console.log(`Откройте в браузере и введите имя для входа в чат`);
});

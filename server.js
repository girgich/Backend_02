const http = require("http");

const books = [
    { id: 1, title: "Война и мир", author: "Толстой", year: 1869 },
    { id: 2, title: "Анна Каренина", author: "Толстой", year: 1877 },
    { id: 3, title: "Идиот", author: "Достоевский", year: 1869 },
    { id: 4, title: "Евгений Онегин", author: "Пушкин", year: 1833 }
];

function sendJson(res, status, data) {
    res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
    console.log(req.method, req.url);
    if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Сервер работает");
    } else if (req.method === "GET" && req.url === "/about") {
        sendJson(res, 200, { name: "Павленко Егор Сергеевич", group: "БПИ-24-РП-2", course: "Основы бэкенда" });
    } else if (req.method === "GET" && req.url === "/api/time") {
        sendJson(res, 200, { time: new Date().toISOString() });
    } else if (req.method === "GET" && req.url === "/api/books") {
        sendJson(res, 200, books);
    } else if (req.method === "POST" && req.url === "/api/echo") {
        let body = "";
        req.on("data", chunk => body += chunk);
        req.on("end", () => {
            try {
                sendJson(res, 200, { received: JSON.parse(body) });
            } catch {
                sendJson(res, 400, { error: "Некорректный JSON" });
            }
        });
    } else {
        sendJson(res, 404, { error: "Маршрут не найден" });
    }
});

server.listen(3000, () => console.log("Сервер запущен на порту 3000"));

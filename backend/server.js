const express = require("express");
const cors = require("cors");
const db = require("./banco");

const app = express();

app.use(cors());
app.use(express.json());

db.prepare(`
    CREATE TABLE IF NOT EXISTS pokemon (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT,
        tipo TEXT
    )
`).run();

const quantidade = db.prepare("SELECT COUNT(*) as total FROM pokemon").get();

if (quantidade.total === 0) {
    db.prepare(`
        INSERT INTO pokemon (nome, tipo)
        VALUES (?, ?)
    `).run("Pikachu", "Elétrico");
}

app.get("/pokemon", (req, res) => {
    const pokemons = db.prepare("SELECT * FROM pokemon").all();

    res.json(pokemons);
});
app.post("/pokemon", (req, res) => {
    const { nome, tipo } = req.body;

    const resultado = db.prepare(`
        INSERT INTO pokemon (nome, tipo)
        VALUES (?, ?)
    `).run(nome, tipo);

    res.json({
        id: resultado.lastInsertRowid,
        nome: nome,
        tipo: tipo
    });
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});
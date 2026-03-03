const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// ⚠️ COLE AQUI O SEU NOVO WEBHOOK DO DISCORD
const DISCORD_WEBHOOK = "COLE_AQUI_O_WEBHOOK";

let lastFlight = {};

// Recebe webhook do Newsky
app.post("/webhook/newsky", async (req, res) => {
    lastFlight = req.body;

    try {
        await axios.post(DISCORD_WEBHOOK, {
            content: "✈️ Nova atualização de voo:\n```json\n" +
                     JSON.stringify(req.body, null, 2) +
                     "\n```"
        });

        res.status(200).send("OK");
    } catch (err) {
        console.error(err);
        res.status(500).send("Erro");
    }
});

// API para o site
app.get("/api/flight", (req, res) => {
    res.json(lastFlight);
});

app.listen(10000, () => console.log("Servidor ativo"));

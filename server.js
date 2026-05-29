// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

require('dotenv').config();
mongoose.connect(process.env.MONGO_URI);

// Modelo simples
const Item = mongoose.model('Item', { nome: String });

// Rotas CRUD
app.get('/items', async (req, res) => res.json(await Item.find()));
app.post('/items', async (req, res) => res.json(await Item.create(req.body)));
// ... delete e update seguem a mesma lógica

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));
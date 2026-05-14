const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());


const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite' // This file will be created automatically
});

const Product = sequelize.define('Product', {
    nome: DataTypes.STRING,
    quantidade: DataTypes.INTEGER,
    data: DataTypes.STRING,
    desc: DataTypes.STRING
});

const Historico = sequelize.define('Historico', {
    produtoId: DataTypes.INTEGER,
    acao: DataTypes.STRING,
    quantidadeAntes: DataTypes.INTEGER,
    quantidadeDepois: DataTypes.INTEGER
});

// Sync Database (Creates tables if they don't exist)
sequelize.sync()
    .then(() => console.log(' SQLite Conectado e Tabelas Criadas'))
    .catch(err => console.error('SQLite Erro:', err));


// POST: Create Product
app.post('/produtos', async (req, res) => {
    const { nome, quantidade, data, desc } = req.body;
    try {
        await Product.create({ nome, quantidade, data, desc });
        res.send('Product saved!');
    } catch (error) {
        res.status(500).send('Error saving product.');
    }
});

// GET: All Products
app.get('/produtos', async (req, res) => {
    try {
        const products = await Product.findAll();
        res.json(products);
    } catch (error) {
        res.status(500).send('Error fetching products');
    }
});

// PUT: Update Product & Log History
app.put('/produtos/:id', async (req, res) => {
    const { id } = req.params;
    const { quantidade } = req.body;

    try {
        const product = await Product.findByPk(id);
        if (!product) {
            return res.status(404).send('Produto não encontrado');
        }

        const quantidadeAntes = product.quantidade;
        
        // Update Product
        product.quantidade = quantidade;
        await product.save();

        // Create Log
        await Historico.create({
            produtoId: id,
            acao: 'Atualização de quantidade',
            quantidadeAntes: quantidadeAntes,
            quantidadeDepois: quantidade
        });

        res.send('Produto atualizado com sucesso!');
    } catch (error) {
        console.error(error);
        res.status(500).send('Erro ao atualizar o produto');
    }
});

// GET: History
app.get('/historico', async (req, res) => {
    try {
        const logs = await Historico.findAll({ order: [['createdAt', 'DESC']] });
        res.json(logs);
    } catch (error) {
        res.status(500).send('Erro ao buscar histórico');
    }
});

app.listen(3000, () => {
    console.log('🚀 Server running on port 3000');
});
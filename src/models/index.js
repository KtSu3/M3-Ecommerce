const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Modelo Produto [cite: 30]
const Produto = sequelize.define('Produto', {
    titulo: DataTypes.STRING,
    preco: DataTypes.DECIMAL(10, 2),
    categoria: DataTypes.STRING,
    imagem_url: DataTypes.STRING,
    estoque: DataTypes.INTEGER // Requisito de estoque [cite: 12]
});

// Modelo Cliente
const Cliente = sequelize.define('Cliente', {
    nome: DataTypes.STRING,
    email: DataTypes.STRING
});

// Modelo Pedido
const Pedido = sequelize.define('Pedido', {
    data: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    total: DataTypes.DECIMAL(10, 2)
});

// Modelo ItemPedido
const ItemPedido = sequelize.define('ItemPedido', {
    quantidade: DataTypes.INTEGER,
    precoUnitario: DataTypes.DECIMAL(10, 2)
});

// Relacionamentos 
Cliente.hasMany(Pedido);
Pedido.belongsTo(Cliente);

Pedido.hasMany(ItemPedido);
ItemPedido.belongsTo(Pedido);

Produto.hasMany(ItemPedido);
ItemPedido.belongsTo(Produto);

module.exports = { sequelize, Produto, Cliente, Pedido, ItemPedido };
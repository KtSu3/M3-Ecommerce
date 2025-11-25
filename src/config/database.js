const { Sequelize } = require('sequelize');

// Configuração simples da conexão MySQL
const sequelize = new Sequelize('nome_do_banco', 'usuario', 'senha', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false // Desabilita logs de SQL no terminal para limpeza
});

module.exports = sequelize;
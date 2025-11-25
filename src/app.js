const express = require('express');
const { sequelize } = require('./models');
const produtoCtrl = require('./controllers/produtoController');
const pedidoCtrl = require('./controllers/pedidoController');

const app = express();
app.use(express.json());

// Rotas [cite: 27, 38]
app.post('/api/importar', produtoCtrl.importarProdutos);
app.get('/api/produtos', produtoCtrl.listar);
app.post('/api/pedidos', pedidoCtrl.criarPedido);

// Sincroniza banco e inicia servidor
sequelize.sync({ force: false }).then(() => {
    console.log('Banco conectado e sincronizado.');
    app.listen(3000, () => console.log('Servidor rodando na porta 3000'));
});
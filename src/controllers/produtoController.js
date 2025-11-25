const axios = require('axios');
const { Produto } = require('../models');

exports.importarProdutos = async (req, res) => {
    try {
        // Consome FakeStore API [cite: 20]
        const response = await axios.get('https://fakestoreapi.com/products');
        
        const produtos = response.data.map(p => ({
            titulo: p.title,
            preco: p.price,
            categoria: p.category,
            imagem_url: p.image,
            estoque: Math.floor(Math.random() * 50) + 10 // Estoque inicial aleatório [cite: 23]
        }));

        // Insere ou atualiza no MySQL [cite: 22]
        await Produto.bulkCreate(produtos); 
        
        res.json({ msg: 'Produtos importados com sucesso', total: produtos.length });
    } catch (error) {
        res.status(500).json({ error: 'Erro na importação' });
    }
};

exports.listar = async (req, res) => {
    // Listagem com filtros seria implementada aqui [cite: 29]
    const produtos = await Produto.findAll();
    res.json(produtos);
};
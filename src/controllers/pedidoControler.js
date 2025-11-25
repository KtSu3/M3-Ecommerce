const { sequelize, Produto, Pedido, ItemPedido, Cliente } = require('../models');

exports.criarPedido = async (req, res) => {
    const t = await sequelize.transaction(); // Inicia transação

    try {
        const { clienteEmail, itens } = req.body;
        let totalPedido = 0;

        // 1. Busca ou cria cliente
        const [cliente] = await Cliente.findOrCreate({ 
            where: { email: clienteEmail }, defaults: { nome: 'Cliente Novo' }, transaction: t 
        });

        // 2. Cria estrutura do pedido
        const novoPedido = await Pedido.create({ ClienteId: cliente.id, total: 0 }, { transaction: t });

        // 3. Processa itens
        for (const item of itens) {
            const produtoDb = await Produto.findByPk(item.produtoId, { transaction: t });

            // Validação de estoque no Backend [cite: 35, 41]
            if (!produtoDb || produtoDb.estoque < item.quantidade) {
                throw new Error(`Estoque insuficiente para: ${produtoDb?.titulo}`);
            }

            // Atualiza estoque (Decrementa) [cite: 43]
            await produtoDb.decrement('estoque', { by: item.quantidade, transaction: t });

            // Cria ItemPedido
            await ItemPedido.create({
                PedidoId: novoPedido.id,
                ProdutoId: produtoDb.id,
                quantidade: item.quantidade,
                precoUnitario: produtoDb.preco
            }, { transaction: t });

            totalPedido += (produtoDb.preco * item.quantidade);
        }

        // Atualiza total e commita
        await novoPedido.update({ total: totalPedido }, { transaction: t });
        await t.commit();

        res.status(201).json({ msg: 'Pedido criado', id: novoPedido.id });

    } catch (error) {
        await t.rollback(); // Desfaz tudo se der erro
        res.status(400).json({ error: error.message });
    }
};
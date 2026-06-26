const express = require("express");
const router = express.Router();

const { listaProdutos } = require("./data/memory");

// Listar produtos
router.get("/produtos", (req, res) => {
    res.json(listaProdutos);
});

// Cadastrar produto
router.post("/produtos", (req, res) => {

    const { nomeProduto, preco, categoria, estoque } = req.body;

    if (!nomeProduto) {
        return res.status(400).json({
            mensagem: "O nome do produto é obrigatório!"
        });
    }

    const novoProduto = {
        id: listaProdutos.length + 1,
        nomeProduto,
        preco,
        categoria,
        estoque
    };

    listaProdutos.push(novoProduto);

    return res.status(201).json({
        mensagem: "Produto criado com sucesso!",
        produtoCriado: novoProduto
    });
});

// Remover produto
router.delete("/produtos/:id", (req, res) => {

    const { id } = req.params;

    const index = listaProdutos.findIndex(p => p.id == id);

    if (index === -1) {
        return res.status(404).json({
            mensagem: "Produto não encontrado!"
        });
    }

    const removido = listaProdutos.splice(index, 1);

    return res.status(200).json({
        mensagem: "Produto removido com sucesso!",
        produtoRemovido: removido[0]

        
    });
});

router.put("/produtos/:id", (req, res) => {

    const { id } = req.params;
    const { nomeProduto, preco, categoria, estoque } = req.body;

    // Procura o produto pelo ID
    const produto = listaProdutos.find(p => p.id == id);

    // Verifica se o produto existe
    if (!produto) {
        return res.status(404).json({
            mensagem: "Produto não encontrado!"
        });
    }

    // Atualiza os dados
    produto.nomeProduto = nomeProduto;
    produto.preco = preco;
    produto.categoria = categoria;
    produto.estoque = estoque;

    // Retorna o produto atualizado
    return res.status(200).json({
        mensagem: "Produto atualizado com sucesso!",
        produto
    });

});

module.exports = router;
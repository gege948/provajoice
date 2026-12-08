let produtos = [
    {id: 1, nome: "tênis", preco: 150},
    {id: 2, nome: "boné", preco: 50},
    {id: 3, nome: "mochila", preco: 90},
];

const express = require("express");
const app = express();

app.use(express.json());
let produto = [ {id: 1, nome: "tênis", preco: 150},
    {id: 2, nome: "boné", preco: 50},
    {id: 3, nome: "mochila", preco: 90},
];

let proximoid = 4;

app.get ("/produtos", (req, res) => {
    let lista = [...produtos].sort((a, b) => a.preco - b.preco);
     res.status(200).json(lista);
});
 
app.get("/produtos/:id", (req, res) => {
    let id = Number(req.params.id);
    let produto = produtos.find(p => p.id === id);
    if (produto) {
        res.status(200).json(produto);
    } else {
        res.status(404).json({ error: "Produto não encontrado" });
    }
});

app.post("/produtos", (req, res) => {
    let { nome, preco } = req.body;
    let novoProduto = { id: proximoid++, nome, preco, promocao: preco < 100 };;
    
    produtos.push(novoProduto);
    res.status(201).json(novoProduto);
});

app.delete("/produtos/:id", (req, res) => {
    let id = Number(req.params.id);
    let posicao = produtos.findIndex(p => p.id === id);
    if (posicao !== -1) {
        produtos.splice(posicao, 1);
        res.status(200).json({ message: "Produto removido com sucesso" });
    } else {
        res.status(404).json({ error: "Produto não encontrado" });
    }
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});

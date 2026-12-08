app.get("/produtos/:id", (req, res) => {
    let id = Number(req.params.id);
    let posicao = -1;

for (let i=0; i < produtos.length; i++) {
   if (produtos [i].id === id) {
    posicao = i;
    break;
   }

}

if (posicao !== -1) {
    res.status(200).json(produtos[posicao]);
} else {
    res.status(404).json({erro: "Produto não encontrado" });
}
});

senha.shift();
 alteracoes.pop();
 remedios.splice(0, 0, 'dipirona');


 const prompt = require("prompt-sync")(); 
let valor = Number(prompt("Quanto você tem para gastar? ")); 

let produto = produtos.find(p=> p.preco <=valor);

if (produto) {
    console.log(produto);
} else {
    console.log("nenhum produto cabe no seu orçamento");
}
produtos.sort ((a, b) => b.preco - a.preco);
console.log(produtos [0].nome);


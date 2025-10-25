const express = require("express");
const app = express();
const PORT = 8081;
const pathFile = "./produtos.json";
const fs = require("fs");

//MIDDLEWARE PARA RECEBER JSON
app.use(express.json());

app.post("/produtos", (req, res) => {

    try {
        const { nome, preco } = req.body;

        if (nome == "" || nome == undefined || preco == "" || preco == undefined || isNaN(preco)) {
            res.status(400).json({ error: "Tipo de arquivo INVÁLIDO" });
        };

        const produto = { // Objeto JAVASCRIPT
            nome: nome,
            preco: preco
        }

        const data = fs.readFileSync(pathFile, "utf-8"); // Ler objeto
        const produtos = JSON.parse(data); // Converter de JSON para JAVASCRIPT

        produtos.push(produto); // Function .push() empurra o objeto para o final

        fs.writeFileSync(pathFile, JSON.stringify(produtos, null, 4)); // Converter de JAVASCRIPT para JSON

        res.status(201).json({
            message: "Produto cadastrado com SUCESSO",
            produto: produto
        });

    } catch (error) {

        console.error("ERRO ao cadastrar o Produto", error);
        res.status(500).json({ error: "Erro interno no servidor ao cadastrar produto" })

    }
});

app.listen(PORT, () => {
    console.log(`O servidor está rodando em http://localhost:${PORT}`)
})

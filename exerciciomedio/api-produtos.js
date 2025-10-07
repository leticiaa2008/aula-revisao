const express = require('express');
const app = express();
const PORT = 3002;

app.use(express.json());


let produtos = [
    {
        id: 1,
        nome: "Refrigerante Cola",
        preco: 9.50,
        categoria: "Refrigerantes"
    },
    {
        id: 2,
        nome: "Bolo de Cenoura",
        preco: 24.50,
        categoria: "Bolos"
    }
];

app.get('/produtos', (req, res) => {
    res.json(produtos);
});

app.get('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id) ;
    const produto = produtos.find(p => p.id === id );
    
    if (produto) {
        res.json(produto);
    } else {
        res.status(404).json({ erro: 'Produto não encontrado' });
    }
});

app.post('/produtos', (req, res) => {
  const { id, nome, preco, categoria } = req.body;

  if (!id || !nome || !preco || !categoria) {
    return res.status(400).json({ erro: 'Dados incompletos' });
  }

  const novoProduto = { id, nome, preco, categoria };

  produtos.push(novoProduto);
  res.status(201).json(novoProduto);
});
app.put('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = produtos.findIndex(p => p.id === id );
    
    if (index === -1) {
        return res.status(404).json({ erro: 'Produto não encontrado' });
    }
    
    produtos[index] = { ...produtos[index], ...req.body };
    res.json(produtos[index]);
});

app.delete('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = produtos.findIndex(p => p.id === id );
    
    if (index === -1) {
        return res.status(404).json({ erro: 'Produto não encontrado' });
    }
    
    produtos.splice(index, 1);
    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
});
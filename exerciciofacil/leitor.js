// leitor.js

// Importe o módulo fs
const fs = require('fs');

// Primeiro, crie o arquivo dados.txt
const conteudoInicial = 'Nome: João Silva\nIdade: 25\nCidade: São Paulo\nProfissão: Desenvolvedor';

// Escreva o arquivo dados.txt
fs.writeFileSync('dados.txt', conteudoInicial, 'utf-8');
console.log('Arquivo dados.txt criado!');

// Função para ler arquivo
function lerArquivo() {
    try {
        // Leia o arquivo usando fs.readFileSync
        const dados = fs.readFileSync('dados.txt', 'utf-8');

        console.log('=== CONTEÚDO DO ARQUIVO ===');
        console.log(dados);

        // Conte quantas linhas tem o arquivo
        const linhas = dados.split('\n');
        console.log(`Número de linhas: ${linhas.length}`);

    } catch (error) {
        console.error('Erro ao ler arquivo:', error.message);
    }
}

// Execute a função
lerArquivo();

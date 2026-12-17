require('dotenv').config(); //Carrega as variáveis do arquivo .env

const express = require('express'); //Express é uma biblioteca utilizada para criar servidores e APIs de forma simples.
const cors = require('cors'); //Ele permite que outro site ou outra porta consiga acessar sua API.
const { Pool } = require('pg'); //A biblioteca pg permite conectar o Node ao banco.
const path = require('path'); // Permite trabalhar com os caminhos das pastas
const os = require('os'); //O módulo 'os' permite obter informações do sistema operacional.

// Inicializa o Express
const app = express(); //app representa o servidor. Tudo será feito através dela.

// Configura os middlewares
app.use(cors()); //Ativa o CORS para todas as rotas.
app.use(express.json());

// Disponibiliza os arquivos do frontend
app.use(express.static(path.join(__dirname, 'Public')));

const port = process.env.PORT || 3001;

// Configuração do pool de conexão com PostgreSQL
const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
});

app.get('/doces', async (req, res) => {
    try {

        const query = `
            SELECT *
            FROM public.doces
        `;

        const result = await pool.query(query); //Aqui acontece a consulta.

        return res.status(200).json(result.rows); //contém todas as linhas encontradas.

    } catch (error) {

        console.log('ERRO NO BANCO:');
        console.log(error);

        return res.status(500).json({
            mensagem: "Erro ao consultar doces",
            erro: error.message
        });

    }
});


app.get('/trufas', async (req, res) => {
    try {
        const resultado = await pool.query(
            'SELECT * FROM public.doces WHERE id_categoria = 1'
        );

        res.json(resultado.rows);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
});

app.get('/paodemel', async (req, res) => {
    try {
        const resultado = await pool.query(
            'SELECT * FROM public.doces WHERE id_categoria = 2'
        );

        res.json(resultado.rows);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
});

// Define a porta do servidor
const PORT = process.env.PORT || 3001;

// Inicia o servidor
app.listen(PORT, () => {
    console.log('\n========================================');
    console.log('   CATÁLOGO DE DOCES - SERVIDOR ONLINE');
    console.log('========================================');
    console.log(`\nAcesse: http://localhost:${PORT}`);
    console.log('\nPressione Ctrl + C para encerrar.');
    console.log('========================================\n');
});
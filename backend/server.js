const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');

const app = express();
app.use(cors());
app.use(express.json());

// Conexão ao banco de dados
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '300406',
    database: 'db',
});

// Função para validar o formato de email
function Validação(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Rota para login
app.post('/login', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Por favor, preencha todos os campos obrigatórios!' });
    }

    if (!Validação(username)) {
        return res.status(400).json({ message: 'Formato de email inválido!' });
    }

    try {
        const db = await pool.getConnection();
        const [rows] = await db.query('SELECT * FROM `users` WHERE `email` = ?', [username]);
        db.release();

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado!' });
        }

        const user = rows[0];
        const isPasswordValid = await bcrypt.compare(password, user.password_hash);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Email ou Senha incorretos, tente novamente!!' });
        }

        return res.status(200).json({ message: 'Login bem-sucedido!' });
    } catch (error) {
        console.error('Erro ao processar o login:', error);
        return res.status(500).json({ message: 'Erro interno do servidor!' });
    }
});

// Rota para registro
app.post('/register', async (req, res) => {
    const { nomeusuario, passusuario } = req.body;

    if (!nomeusuario || !passusuario) {
        return res.status(400).json({ message: 'Por favor, preencha todos os campos obrigatórios!' });
    }

    if (!Validação(nomeusuario)) {
        return res.status(400).json({ message: 'Formato de email inválido!' });
    }

    try {
        const db = await pool.getConnection();
        const [existingUser] = await db.query('SELECT * FROM `users` WHERE `email` = ?', [nomeusuario]);

        if (existingUser.length > 0) {
            db.release();
            return res.status(409).json({ message: 'Este email já está registrado!' });
        }

        const hashedPassword = await bcrypt.hash(passusuario, 10);

        await db.query('INSERT INTO `users` (`email`, `password_hash`) VALUES (?, ?)', [
            nomeusuario,
            hashedPassword,
        ]);

        db.release();

        return res.status(201).json({ message: 'Usuário registrado com sucesso!' });
    } catch (error) {
        console.error('Erro ao registrar usuário:', error);
        return res.status(500).json({ message: 'Erro interno do servidor!' });
    }
});

// Rota para listar usuários
app.get('/users', async (req, res) => {
    try {
        const db = await pool.getConnection();
        const [rows] = await db.query('SELECT * FROM `users`');
        db.release();
        return res.status(200).json(rows);
    } catch (error) {
        console.error('Erro ao buscar usuários:', error);
        return res.status(500).json({ message: 'Erro interno do servidor!' });
    }
});

// Rota para excluir um usuário
app.delete('/users/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const db = await pool.getConnection();
        await db.query('DELETE FROM `users` WHERE `id` = ?', [id]);
        db.release();
        return res.status(200).json({ message: 'Usuário excluído com sucesso!' });
    } catch (error) {
        console.error('Erro ao excluir usuário:', error);
        return res.status(500).json({ message: 'Erro interno do servidor!' });
    }
});

// Rota para listar sistemas
app.get('/systems', async (req, res) => {
    try {
        const db = await pool.getConnection();
        const [rows] = await db.query('SELECT * FROM `systems`');
        db.release();
        return res.status(200).json(rows);
    } catch (error) {
        console.error('Erro ao buscar sistemas:', error);
        return res.status(500).json({ message: 'Erro interno do servidor!' });
    }
});

// Rota para adicionar sistemas
app.post('/systems', async (req, res) => {
    const { name, URL, descricao } = req.body;

    if (!name || !URL || !descricao) {
        return res.status(400).json({ message: 'Preencha todos os campos!' });
    }

    try {
        const db = await pool.getConnection();
        await db.query('INSERT INTO `systems` (`name`, `url`, `status`, `descricao` ) VALUES (?, ?, ?, ?)', [
            name,
            URL,
            'ativo',
            descricao,
        ]);
        db.release();
        return res.status(201).json({ message: 'Sistema adicionado com sucesso!' });
    } catch (error) {
        console.error('Erro ao adicionar sistema:', error);
        return res.status(500).json({ message: 'Erro interno do servidor!' });
    }
});

// Rota para excluir sistemas
app.delete('/systems/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const db = await pool.getConnection();
        await db.query('DELETE FROM `systems` WHERE `id` = ?', [id]);
        db.release();
        return res.status(200).json({ message: 'Sistema excluído com sucesso!' });
    } catch (error) {
        console.error('Erro ao excluir sistema:', error);
        return res.status(500).json({ message: 'Erro interno do servidor!' });
    }
});

app.listen(5000, () => {
    console.log('Servidor rodando na porta 5000');
});
const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
app.use(bodyParser.json());

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

function query(sql, params) {
    return new Promise((resolve, reject) => {
        pool.query(sql, params, (error, results) => {
            if (error) reject(error);
            else resolve(results);
        });
    });
}

app.post('/register', async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        const user = await query('INSERT INTO users (username, password) VALUES (?, ?)', [req.body.username, hashedPassword]);
        res.status(201).send({ userId: user.insertId });
    } catch {
        res.status(500).send();
    }
});

app.post('/login', async (req, res) => {
    const user = await query('SELECT * FROM users WHERE username = ?', [req.body.username]);
    if (user.length > 0 && await bcrypt.compare(req.body.password, user[0].password)) {
        const accessToken = jwt.sign({ name: user[0].username,  id: user[0].id }, process.env.JWT_SECRET);
        res.send({ accessToken });
    } else {
        res.status(401).send({ message: 'Username or password is incorrect' });
    }
});

app.get('/users', authenticateToken, async (req, res) => {
    const users = await query('SELECT * FROM users');
    res.send(users);
});

app.get('/users/:id', authenticateToken, async (req, res) => {
    const user = await query('SELECT * FROM users WHERE id = ?', [req.params.id]);
    res.send(user[0]);
});

app.put('/users/:id', authenticateToken, async (req, res) => {
    await query('UPDATE users SET username = ?, password = ? WHERE id = ?', [req.body.username, req.body.password, req.params.id]);
    res.status(204).send();
});

app.delete('/users/:id', authenticateToken, async (req, res) => {
    await query('DELETE FROM users WHERE id = ?', [req.params.id]);
    res.status(204).send();
});

function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (token == null) return res.sendStatus(401);
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
}

app.listen(3000);
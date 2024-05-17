const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../../config/db');
const router = express.Router();

router.post('/register', async (request, response) => {
    const { email, name, firstname, password } = request.body;
    if (!email || !name || !firstname || !password) {
        return response.status(400).send({msg : 'Bad parameter'});
    }
    const queryCheck = 'SELECT * FROM user WHERE email = ?';
    const [rows] = await pool.query(queryCheck, [email]);
    if (rows.length > 0) {
        response.status(400).send({msg: 'Account already exists'});
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const query = 'INSERT INTO user (email, name, firstname, password) VALUES (?, ?, ?, ?)';
    try {
        await pool.query(query, [email, name, firstname, hashedPassword]);
        const token = jwt.sign({ email: email }, process.env.SECRET_KEY, { expiresIn: '1h' });
        response.send({ token });
        response.status(201).send();
    } catch (error) {
        console.error(error);
        response.status(500).send({ message: 'An error occurred', error: error });
    }
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).send({msg : 'Bad parameter'});
    }
    const query = 'SELECT * FROM user WHERE email = ?';
    try {
        const [rows] = await pool.query(query, [email]);
        if (rows.length === 0) {
            return res.status(400).send({msg: 'Invalid Credentials'});
        }
        const user = rows[0];
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).send({msg: 'Invalid Credentials'});
        }
        const token = jwt.sign({ id: user.id }, process.env.SECRET_KEY, { expiresIn: '1h' });
        res.send({ token });
    } catch (error) {
        console.error(error);
        res.status(500).send({ msg: 'An error occurred', error: error });
    }
});

module.exports = router;
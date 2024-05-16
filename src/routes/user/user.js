const express = require('express');
const pool = require('../../config/db');
const authenticateToken = require('../../middleware/auth');
const router = express.Router();

async function getAllUsers() {
    const query = 'SELECT * FROM user';
    try {
        const [rows] = await pool.query(query);
        return rows;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

router.get('/', authenticateToken, async (req, res) => {
    try {
        const users = await getAllUsers();
        res.send(users);
    } catch (error) {
        res.status(500).send({ message: 'An error occurred', error: error });
    }
});

router.get('/:id', authenticateToken, async (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM user WHERE id = ?';
    try {
        const [rows] = await pool.query(query, [id]);
        res.send(rows[0]);
    } catch (error) {
        res.status(500).send({ message: 'An error occurred', error: error });
    }
});

// Similar changes can be made to the other routes

module.exports = router;
const express = require('express');
const pool = require('../../config/db');
const authenticateToken = require('../../middleware/auth');
const router = express.Router();
const moment = require('moment');

router.get('/', authenticateToken, async (req, res) => {
    const { id } = req.user;
    const query = 'SELECT id, email, password, created_at, firstname, name FROM user WHERE id = ?';
    try {
        const [rows] = await pool.query(query, [id]);
        if (rows.length === 0) {
            return res.status(404).send({ msg: 'Not found'});
        }
        rows[0].created_at = moment(rows[0].created_at).format('YYYY-MM-DD HH:mm:ss');
        rows[0].id = rows[0].id.toString();
        res.send(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).send({ msg: 'Internal server error'});
    }
});

router.get('/todos', authenticateToken, async (req, res) => {
    // Get todolist of the authenticated user
});

module.exports = router;
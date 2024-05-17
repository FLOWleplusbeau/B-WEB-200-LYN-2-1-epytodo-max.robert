const express = require('express');
const pool = require('../../config/db');
const authenticateToken = require('../../middleware/auth');
const router = express.Router();
const moment = require('moment');

router.get('/', authenticateToken, async (req, res) => {
    const { id } = req.user;
    const query = 'SELECT * FROM user WHERE id = ?';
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
    const { id } = req.user;
    const query = 'SELECT * FROM todo WHERE user_id = ?';
    try {
        const [rows] = await pool.query(query, [id]);
        rows.forEach(row => {
            row.id = row.id.toString();
            row.created_at = moment(row.created_at).format('YYYY-MM-DD HH:mm:ss');
            row.due_time = moment(row.due_time).format('YYYY-MM-DD HH:mm:ss');
        });
        res.send(rows);
    } catch (error) {
        console.error(error);
        res.status(500).send({ msg: 'Internal server error'});
    }
});

module.exports = router;
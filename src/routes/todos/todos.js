const express = require('express');
const pool = require('../../config/db');
const authenticateToken = require('../../middleware/auth');
const router = express.Router();
const moment = require('moment');

router.get('/', authenticateToken, async (req, res) => {
    const userId = req.user.id;
    if (!userId) return res.status(400).send({ msg: 'Bad parameter'});
    const query = 'SELECT * FROM todo WHERE user_id = ?';
    try {
        const [rows] = await pool.query(query, [userId]);
        rows.forEach(row => {
            row.created_at = moment(row.created_at).format('YYYY-MM-DD HH:mm:ss');
            row.due_time = moment(row.due_time).format('YYYY-MM-DD HH:mm:ss');
            row.id = row.id.toString();
        });
        res.send(rows);
    }
    catch (error) {
        console.error(error);
        res.status(500).send({ msg: 'Internal server error'});
    }
});

router.post('/', authenticateToken, async (req, res) => {
    const { title, description, due_time, user_id, status } = req.body;
    if (!title || !description || !due_time || user_id === undefined || !status) {
        return res.status(400).json({ msg: 'Bad parameter' });
    }
    const query = 'INSERT INTO todo (title, description, due_time, user_id, status) VALUES (?, ?, ?, ?, ?)';
    try {
        await pool.query(query, [title, description, due_time, user_id, status]);

        const [rows] = await pool.query('SELECT * FROM todo WHERE id = LAST_INSERT_ID()');
        if (rows.length === 0) {
            return res.status(404).json({ msg: 'Not found' });
        }
        rows[0].created_at = moment(rows[0].created_at).format('YYYY-MM-DD HH:mm:ss');
        rows[0].id = rows[0].id.toString();
        res.status(201).send(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).send({ msg: 'Internal server error'});
    }
});

router.get('/:id', authenticateToken, async (req, res) => {
    const { id } = req.params;
    if (!id) return res.status(400).json({ msg: 'Bad parameter' });
    const query = 'SELECT * FROM todo WHERE id = ? AND user_id = ?';
    try {
        const [rows] = await pool.query(query, [id, req.user.id]);
        if (rows.length === 0) {
            return res.status(404).json({ msg: 'Not found' });
        }
        rows[0].created_at = moment(rows[0].created_at).format('YYYY-MM-DD HH:mm:ss')
        rows.due_time = moment(rows[0].due_time).format('YYYY-MM-DD HH:mm:ss');;
        rows[0].id = rows[0].id.toString();
        res.send(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).send({ msg: 'Internal server error'});
    }
});

router.put('/:id', authenticateToken, async (req, res) => {
    const { id } = req.params;
    const { title, description, due_time, user_id, status } = req.body;

    if (!id || !title || !description || !due_time || user_id === undefined || !status) {
        return res.status(400).json({ msg: 'Bad parameter' });
    }
    const query = 'UPDATE todo SET title = ?, description = ?, due_time = ?, user_id = ?, status = ? WHERE id = ?';
    try {
        await pool.query(query, [title, description, due_time, user_id, status, id]);

        const [rows] = await pool.query('SELECT * FROM todo WHERE id = ?', [id]);
        if (rows.length === 0) {
            return res.status(404).json({ msg: 'Not found' });
        }
        rows[0].created_at = moment(rows[0].created_at).format('YYYY-MM-DD HH:mm:ss');
        rows[0].id = rows[0].id.toString();
        res.send(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).send({ msg: 'Internal server error'});
    }
});

router.delete('/:id', authenticateToken, async (req, res) => {
    const { id } = req.params;
    if (!id) return res.status(400).json({ msg: 'Bad parameter'});
    const query = 'DELETE FROM todo WHERE id = ?';
    try {
        await pool.query(query, [id]);
        res.status(204).send({msg: 'Successfully deleted record number:, ' + id});
    } catch (error) {
        console.error(error);
        res.status(500).send({ msg: 'Internal server error'});
    }
});

module.exports = router;
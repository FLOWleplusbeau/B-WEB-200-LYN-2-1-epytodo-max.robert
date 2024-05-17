const express = require('express');
const pool = require('../../config/db');
const authenticateToken = require('../../middleware/auth');
const router = express.Router();
const moment = require('moment');

router.get('/:id', authenticateToken, async (req, res) => {
    const { id } = req.params;
    if (!id) return res.status(400).json({ msg: 'Bad parameter' });
    const query = 'SELECT * FROM user WHERE id = ?';
    try {
        const [rows] = await pool.query(query, [id]);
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

router.get('/:email', authenticateToken, async (req, res) => {
    const { email } = req.params;
    if (!email) return res.status(400).json({ msg: 'Bad parameter' });
    const query = 'SELECT * FROM user WHERE email = ?';
    try {
        const [rows] = await pool.query(query, [email]);
        if (rows.length === 0) {
            return res.status(404).send({ message: 'Not found' });
        }
        rows[0].created_at = moment(rows[0].created_at).format('YYYY-MM-DD HH:mm:ss');
        rows[0].id = rows[0].id.toString();
        res.send(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).send({ msg: 'Internal server error'});
    }
});

router.put('/:id', authenticateToken, async (req, res) => {
    const { id } = req.params;
    const { email, name, firstname, password } = req.body;
    if (!id || !email || !name || !firstname || !password) {
        return res.status(400).json({ msg: 'Bad parameter' });
    }
    const query = 'UPDATE user SET email = ?, name = ?, firstname = ?, password = ? WHERE id = ?';
    try {
        await pool.query(query, [email, name, firstname, password, id]);
        const [updatedRows] = await pool.query('SELECT * FROM user WHERE id = ?', [id]);
        if (updatedRows.length === 0) {
            return res.status(404).json({ msg: 'Not found' });
        }
        updatedRows[0].created_at = moment(updatedRows[0].created_at).format('YYYY-MM-DD HH:mm:ss');
        updatedRows[0].id = updatedRows[0].id.toString();
        res.send(updatedRows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).send({ msg: 'Internal server error'});
    }
});

router.delete('/:id', authenticateToken, async (req, res) => {
    const { id } = req.params;
    if (!id) return res.status(400).json({ msg: 'Bad parameter' });
    const checkQuery = 'SELECT * FROM user WHERE id = ?';
    try {
        const [checkRows] = await pool.query(checkQuery, [id]);
        if (checkRows.length === 0) {
            return res.status(404).json({ msg: 'Not found' });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).send({ msg: 'Internal server error'});
    }
    const deleteQuery = 'DELETE FROM user WHERE id = ?';
    try {
        await pool.query(deleteQuery, [id]);
        console.log({ msg: 'Successfully deleted record number:' + id });
        res.status(204).send({ msg: 'Successfully deleted record number: ' + id });
    } catch (error) {
        console.error(error);
        res.status(500).send({ msg: 'Internal server error'});
    }
});

module.exports = router;
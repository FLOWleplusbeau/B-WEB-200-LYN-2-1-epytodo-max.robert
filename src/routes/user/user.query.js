const pool = require('../../config/db');

async function getAllUsers() {
    const [rows] = await pool.promise().query('SELECT * FROM users');
    return rows;
}

async function getUserById(id) {
    const [rows] = await pool.promise().query('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
}

async function createUser(user) {
    const [result] = await pool.promise().query('INSERT INTO users SET ?', [user]);
    return result.insertId;
}

async function updateUser(id, user) {
    await pool.promise().query('UPDATE users SET ? WHERE id = ?', [user, id]);
}

async function deleteUser(id) {
    await pool.promise().query('DELETE FROM users WHERE id = ?', [id]);
}

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};
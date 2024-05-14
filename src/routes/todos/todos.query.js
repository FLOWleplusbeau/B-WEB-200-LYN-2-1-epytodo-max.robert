const pool = require('../../config/db');

async function getAllTodos() {
    const [rows] = await pool.promise().query('SELECT * FROM todos');
    return rows;
}

async function getTodoById(id) {
    const [rows] = await pool.promise().query('SELECT * FROM todos WHERE id = ?', [id]);
    return rows[0];
}

async function createTodo(todo) {
    const [result] = await pool.promise().query('INSERT INTO todos SET ?', [todo]);
    return result.insertId;
}

async function updateTodo(id, todo) {
    await pool.promise().query('UPDATE todos SET ? WHERE id = ?', [todo, id]);
}

async function deleteTodo(id) {
    await pool.promise().query('DELETE FROM todos WHERE id = ?', [id]);
}

module.exports = {
    getAllTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo
};
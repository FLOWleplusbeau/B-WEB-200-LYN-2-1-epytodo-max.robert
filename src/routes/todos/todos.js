const express = require('express');
const pool = require('../../config/db');
const authenticateToken = require('../../middleware/auth');
const { getAllTodos, createTodo, updateTodo, deleteTodo } = require('./todos.query');
const router = express.Router();

router.get('/', authenticateToken, async (req, res) => {
    // Get all todos logic goes here

    // exemple
    //
    // const todos = await getAllTodos();
    // res.send(todos);
});

router.post('/', authenticateToken, async (req, res) => {
    // Create todo logic goes here
});

router.put('/:id', authenticateToken, async (req, res) => {
    // Update todo logic goes here
});

router.delete('/:id', authenticateToken, async (req, res) => {
    // Delete todo logic goes here
});

module.exports = router;
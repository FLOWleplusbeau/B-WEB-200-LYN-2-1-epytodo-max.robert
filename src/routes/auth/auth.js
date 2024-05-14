const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../../config/db');
const router = express.Router();
const { createUser } = require('../user/user.query');

router.post('/register', async (req, res) => {
    // Registration logic goes here
});

router.post('/login', async (req, res) => {
    // Login logic goes here
});

module.exports = router;
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth/auth');
const userRoutes = require('./routes/user/user');
const usersRoutes = require('./routes/users/users');
const todoRoutes = require('./routes/todos/todos');
const notFoundMiddleware = require('./middleware/notFound');
const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use('', authRoutes);
app.use('/user', userRoutes);
app.use('/users', usersRoutes);
app.use('/todos', todoRoutes);
app.use(notFoundMiddleware);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
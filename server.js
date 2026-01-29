require('dotenv').config(); 
const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();

app.use(cors()); 
app.use(express.json()); 

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

pool.connect((err) => {
    if (err) console.error('Database connection error:', err.stack);
    else console.log('Connected to PostgreSQL database');
});

app.post('/save-user', async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO users (username, email, password) VALUES ($1, $2, md5($3)) RETURNING *', 
            [username, email, password]
        );
        res.status(200).send("User saved successfully!");
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Error saving data");
    }
});

app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await pool.query(
            'SELECT * FROM users WHERE email = $1 AND password = md5($2)',
            [email, password]
        );

        if (user.rows.length > 0) {
            res.status(200).send(`Welcome back, ${user.rows[0].username}!`);
        } else {
            res.status(401).send("Invalid email or password.");
        }
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Login error");
    }
});

app.get('/admin/users', async (req, res) => {
    try {
    
        const allUsers = await pool.query('SELECT id, username, email FROM users');
        
    
        res.json(allUsers.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Database Error");
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
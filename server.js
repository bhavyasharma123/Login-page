const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();

app.use(cors()); 
app.use(express.json()); 

const pool = new Pool({
    user: 'postgres',          
    host: 'localhost',
    database: 'my_form_db',    
    password: 'bhavya123@#',  
    port: 5432,
});
app.use(cors());

app.post('/save-user', async (req, res) => {
    const { username, email, password } = req.body;

    try {
        // We use 'md5($3)' to scramble the 3rd variable (password)
        // Find this section in your server.js
          const result = await pool.query(
    '         INSERT INTO users (username, email, password) VALUES ($1, $2, md5($3)) RETURNING *', 
              [username, email, password] );
        res.status(200).send("User saved successfully!");
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Error saving data");
    }
});
// Add this route below your /save-user route
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // Find user by email AND check if MD5(password) matches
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

app.listen(5000, () => {
    console.log("Server is running on http://localhost:5000");
});
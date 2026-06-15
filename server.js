const express = require('express');
const axios = require('axios');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Aje@123456kum',  // replace with your MySQL root password
  database: 'testdb'          // replace with your schema name
});

// Middleware endpoint to sync user
app.post('/users', async (req, res) => {
  const user = req.body;

  try {
    // 1. Save to JSON Server
    await axios.post('http://localhost:3000/users', user);

    // 2. Save to MySQL
    db.query(
      'INSERT INTO users (name, email, age) VALUES (?, ?, ?)',
      [user.name, user.email, user.age],
      (err) => {
        if (err) return res.status(500).send(err);
        res.send({ message: 'User synced to JSON Server + MySQL' });
      }
    );
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.listen(4000, () => console.log('Sync service running on port 4000'));
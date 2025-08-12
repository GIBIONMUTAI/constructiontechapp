// controllers/userController.js
const pool = require('../db');

const userController = {
    createUser: async (req, res) => {
        try {
            const { name, role } = req.body;
            if (!name || !role) {
                return res.status(400).json({ error: 'Name and role are required.' });
            }
            const [rows] = await pool.query('INSERT INTO users (name, role) VALUES (?, ?)', [name, role]);
            const newUserId = rows.insertId;
            const [newUser] = await pool.query('SELECT * FROM users WHERE id = ?', [newUserId]);
            res.status(201).json(newUser[0]);
        } catch (error) {
            console.error('Error creating user:', error);
            res.status(500).json({ error: 'An unexpected error occurred.' });
        }
    },

    getUsers: async (req, res) => {
        try {
            const [rows] = await pool.query('SELECT * FROM users');
            res.status(200).json(rows);
        } catch (error) {
            console.error('Error fetching users:', error);
            res.status(500).json({ error: 'An unexpected error occurred.' });
        }
    },

    getUserById: async (req, res) => {
        try {
            const { id } = req.params;
            const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
            if (rows.length === 0) {
                return res.status(404).json({ error: 'User not found.' });
            }
            res.status(200).json(rows[0]);
        } catch (error) {
            console.error('Error fetching user by ID:', error);
            res.status(500).json({ error: 'An unexpected error occurred.' });
        }
    },
};

module.exports = userController;
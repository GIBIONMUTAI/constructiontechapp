// controllers/bidController.js
const pool = require('../db');

const bidController = {
    createBid: async (req, res) => {
        try {
            const { projectId, contractorId, price, estimatedDuration } = req.body;
            if (!projectId || !contractorId || !price || !estimatedDuration) {
                return res.status(400).json({ error: 'All bid fields are required.' });
            }
            const [userRows] = await pool.query('SELECT * FROM users WHERE id = ? AND role = ?', [contractorId, 'Contractor']);
            if (userRows.length === 0) {
                return res.status(403).json({ error: 'Only a Contractor can submit a bid.' });
            }

            const [bidRows] = await pool.query(
                'INSERT INTO bids (project_id, contractor_id, price, estimated_duration) VALUES (?, ?, ?, ?)',
                [projectId, contractorId, price, estimatedDuration]
            );
            const newBidId = bidRows.insertId;
            const [newBid] = await pool.query('SELECT * FROM bids WHERE id = ?', [newBidId]);
            res.status(201).json(newBid[0]);
        } catch (error) {
            console.error('Error creating bid:', error);
            res.status(500).json({ error: 'An unexpected error occurred.' });
        }
    },
};

module.exports = bidController;
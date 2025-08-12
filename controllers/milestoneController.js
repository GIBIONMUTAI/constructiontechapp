// controllers/milestoneController.js
const pool = require('../db');

const milestoneController = {
    getMilestonesForProject: async (req, res) => {
        try {
            const { projectId } = req.params;
            const [rows] = await pool.query('SELECT * FROM milestones WHERE project_id = ?', [projectId]);
            res.status(200).json(rows);
        } catch (error) {
            console.error('Error fetching milestones:', error);
            res.status(500).json({ error: 'An unexpected error occurred.' });
        }
    },
};

module.exports = milestoneController;
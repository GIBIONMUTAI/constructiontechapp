// controllers/projectController.js
const pool = require('../db');

const projectController = {
    createProject: async (req, res) => {
        try {
            const { homeownerId, title, description, location } = req.body;
            if (!homeownerId || !title || !description || !location) {
                return res.status(400).json({ error: 'All project fields are required.' });
            }
            const [userRows] = await pool.query('SELECT * FROM users WHERE id = ? AND role = ?', [homeownerId, 'Homeowner']);
            if (userRows.length === 0) {
                return res.status(403).json({ error: 'Only a Homeowner can create a project.' });
            }
            
            const [projectRows] = await pool.query(
                'INSERT INTO projects (homeowner_id, title, description, location) VALUES (?, ?, ?, ?)',
                [homeownerId, title, description, location]
            );
            const newProjectId = projectRows.insertId;
            const [newProject] = await pool.query('SELECT * FROM projects WHERE id = ?', [newProjectId]);
            res.status(201).json(newProject[0]);
        } catch (error) {
            console.error('Error creating project:', error);
            res.status(500).json({ error: 'An unexpected error occurred.' });
        }
    },

    getProjectWithBids: async (req, res) => {
        try {
            const { id } = req.params;
            const [projectRows] = await pool.query('SELECT * FROM projects WHERE id = ?', [id]);
            if (projectRows.length === 0) {
                return res.status(404).json({ error: 'Project not found.' });
            }
            const [bidsRows] = await pool.query('SELECT * FROM bids WHERE project_id = ?', [id]);
            const projectWithBids = { ...projectRows[0], bids: bidsRows };
            res.status(200).json(projectWithBids);
        } catch (error) {
            console.error('Error fetching project with bids:', error);
            res.status(500).json({ error: 'An unexpected error occurred.' });
        }
    },
};

module.exports = projectController;
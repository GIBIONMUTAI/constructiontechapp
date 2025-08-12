// routes/milestoneRoutes.js
const express = require('express');
const router = express.Router();
const milestoneController = require('../controllers/milestoneController');

router.get('/:projectId', milestoneController.getMilestonesForProject);

module.exports = router;
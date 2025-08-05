const express = require('express');
const router = express.Router();
const { generateInsights } = require('../controllers/genaiController');

router.post('/insights', generateInsights);

module.exports = router;

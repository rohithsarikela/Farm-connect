const express = require('express');
const router = express.Router();
const { sendMessage, getMessagesForJob } = require('../controllers/messageController');
const { auth } = require('../middleware/auth');

router.post('/:jobId', auth, sendMessage);
router.get('/:jobId', auth, getMessagesForJob);

module.exports = router;

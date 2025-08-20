const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

const router = express.Router();

// GET /users -> list all other users with last message snippet
router.get('/', auth, async (req, res) => {
	try {
		const users = await User.find({ _id: { $ne: req.user._id } }).sort({ name: 1 });
		return res.json({ users: users.map(u => u.toSafeJSON()) });
	} catch (err) {
		return res.status(500).json({ error: 'Internal error' });
	}
});

// Optional helper: ensure or fetch 1:1 conversation id
router.post('/ensure-conversation', auth, async (req, res) => {
	try {
		const { userId } = req.body;
		if (!userId) return res.status(400).json({ error: 'userId required' });
		const participantIds = [req.user._id, userId].map(String).sort();
		let convo = await Conversation.findOne({ participants: { $all: participantIds, $size: 2 } });
		if (!convo) {
			convo = await Conversation.create({ participants: participantIds });
		}
		return res.json({ conversationId: convo._id.toString() });
	} catch (err) {
		return res.status(500).json({ error: 'Internal error' });
	}
});

module.exports = router;



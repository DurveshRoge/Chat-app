const express = require('express');
const auth = require('../middleware/auth');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

const router = express.Router();

// GET /conversations/:id/messages -> paginated history
router.get('/:id/messages', auth, async (req, res) => {
	try {
		const { id } = req.params;
		const { limit = 30, before } = req.query;
		const convo = await Conversation.findById(id);
		if (!convo) return res.status(404).json({ error: 'Not found' });
		const isParticipant = convo.participants.map(String).includes(req.user._id.toString());
		if (!isParticipant) return res.status(403).json({ error: 'Forbidden' });
		const query = { conversation: id };
		if (before) query.createdAt = { $lt: new Date(before) };
		const messages = await Message.find(query)
			.sort({ createdAt: -1 })
			.limit(Number(limit));
		return res.json({ messages: messages.reverse() });
	} catch (err) {
		return res.status(500).json({ error: 'Internal error' });
	}
});

module.exports = router;



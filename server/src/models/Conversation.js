const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema({
	participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }],
	lastMessageAt: { type: Date, default: null },
	lastMessageText: { type: String, default: '' }
}, { timestamps: true });

conversationSchema.index({ participants: 1 });
conversationSchema.index({ updatedAt: -1 });

module.exports = mongoose.model('Conversation', conversationSchema);



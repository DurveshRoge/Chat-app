const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
	conversation: { type: mongoose.Schema.Types.ObjectId, ref: 'Conversation', required: true, index: true },
	sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
	recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
	text: { type: String, required: true },
	status: { type: String, enum: ['sent', 'delivered', 'read'], default: 'sent' }
}, { timestamps: true });

messageSchema.index({ conversation: 1, createdAt: -1 });

module.exports = mongoose.model('Message', messageSchema);



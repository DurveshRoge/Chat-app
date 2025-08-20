const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

const userIdToSocketIds = new Map();

function addConnection(userId, socketId) {
	const list = userIdToSocketIds.get(userId) || new Set();
	list.add(socketId);
	userIdToSocketIds.set(userId, list);
}

function removeConnection(userId, socketId) {
	const list = userIdToSocketIds.get(userId);
	if (!list) return;
	list.delete(socketId);
	if (list.size === 0) userIdToSocketIds.delete(userId);
}

function emitToUser(userId, event, payload) {
	const list = userIdToSocketIds.get(userId);
	if (!list) return;
	for (const sid of list) {
		global.io.to(sid).emit(event, payload);
	}
}

function setupSocket(io) {
	global.io = io;
	io.use(async (socket, next) => {
		try {
			const token = socket.handshake.auth?.token || socket.handshake.headers?.authorization?.replace('Bearer ', '');
			if (!token) return next(new Error('Unauthorized'));
			const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret');
			const user = await User.findById(payload.sub);
			if (!user) return next(new Error('Unauthorized'));
			socket.user = user;
			next();
		} catch (err) {
			next(new Error('Unauthorized'));
		}
	});

	io.on('connection', async (socket) => {
		const user = socket.user;
		addConnection(user._id.toString(), socket.id);
		await User.findByIdAndUpdate(user._id, { isOnline: true, lastSeenAt: new Date() });
		io.emit('presence:update', { userId: user._id.toString(), isOnline: true, lastSeenAt: new Date() });


		socket.on('typing:start', (payload) => {
			const { conversationId, toUserId } = payload || {};
			if (toUserId) emitToUser(toUserId, 'typing:start', { conversationId, fromUserId: user._id.toString() });
		});


		socket.on('typing:stop', (payload) => {
			const { conversationId, toUserId } = payload || {};
			if (toUserId) emitToUser(toUserId, 'typing:stop', { conversationId, fromUserId: user._id.toString() });
		});

		socket.on('message:send', async (payload, ack) => {
			try {
				const { toUserId, text, conversationId: providedConversationId } = payload || {};
				if (!toUserId || !text) return ack?.({ ok: false, error: 'Invalid payload' });
				const participantIds = [user._id.toString(), toUserId].sort();
				let conversation = null;
				if (providedConversationId) {
					conversation = await Conversation.findById(providedConversationId);
				}
				if (!conversation) {
					conversation = await Conversation.findOne({ participants: { $all: participantIds, $size: 2 } });
				}
				if (!conversation) {
					conversation = await Conversation.create({ participants: participantIds });
				}
				let message = await Message.create({
					conversation: conversation._id,
					sender: user._id,
					recipient: toUserId,
					text,
					status: 'sent'
				});
				await Conversation.findByIdAndUpdate(conversation._id, { lastMessageAt: new Date(), lastMessageText: text });

				// delivery receipt if recipient is online
				if (userIdToSocketIds.has(toUserId)) {
					message = await Message.findByIdAndUpdate(message._id, { status: 'delivered' }, { new: true });
					emitToUser(toUserId, 'message:delivered', { messageId: message._id.toString(), conversationId: conversation._id.toString() });
					emitToUser(user._id.toString(), 'message:delivered', { messageId: message._id.toString(), conversationId: conversation._id.toString() });
				}

				emitToUser(toUserId, 'message:new', { message });
				emitToUser(user._id.toString(), 'message:new', { message });
				ack?.({ ok: true, message });
			} catch (err) {
				ack?.({ ok: false, error: 'Internal error' });
			}
		});

		socket.on('message:read', async (payload, ack) => {
			try {
				const { conversationId } = payload || {};
				if (!conversationId) return ack?.({ ok: false, error: 'conversationId required' });
				await Message.updateMany({ conversation: conversationId, recipient: user._id, status: { $ne: 'read' } }, { status: 'read' });
				// Notify other participant(s)
				const conversation = await Conversation.findById(conversationId);
				for (const pid of conversation.participants.map(String)) {
					if (pid !== user._id.toString()) emitToUser(pid, 'message:read', { conversationId, readByUserId: user._id.toString() });
				}
				ack?.({ ok: true });
			} catch (err) {
				ack?.({ ok: false, error: 'Internal error' });
			}
		});

		socket.on('disconnect', async () => {
			removeConnection(user._id.toString(), socket.id);
			const stillOnline = userIdToSocketIds.has(user._id.toString());
			if (!stillOnline) {
				await User.findByIdAndUpdate(user._id, { isOnline: false, lastSeenAt: new Date() });
				io.emit('presence:update', { userId: user._id.toString(), isOnline: false, lastSeenAt: new Date() });
			}
		});
	});
}

module.exports = { setupSocket };



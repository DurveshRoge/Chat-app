const http = require('http');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const { Server } = require('socket.io');
const connectDb = require('./lib/db');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const messageRoutes = require('./routes/messages');
const { setupSocket } = require('./socket');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
	cors: {
		origin: process.env.MOBILE_APP_ORIGIN ? process.env.MOBILE_APP_ORIGIN.split(',') : '*',
		methods: ['GET', 'POST']
	}
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Health
app.get('/health', (req, res) => res.json({ ok: true }));

// Routes
app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/conversations', messageRoutes);

// Socket setup
setupSocket(io);

// Start
const PORT = process.env.PORT || 4000;
connectDb().then(() => {
	server.listen(PORT, () => {
		console.log(`Server listening on http://localhost:${PORT}`);
	});
}).catch((err) => {
	console.error('Failed to start server:', err);
	process.exit(1);
});



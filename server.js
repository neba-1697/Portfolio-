const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const socketIO = require('socket.io');
const http = require('http');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB error:', err));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});

// Projects Endpoints
app.get('/api/projects', (req, res) => {
  const projects = [
    { id: 1, name: 'E-Commerce Platform', status: 'active' },
    { id: 2, name: 'Task Manager', status: 'active' },
    { id: 3, name: 'Weather App', status: 'active' },
    { id: 4, name: 'Chat App', status: 'active' },
    { id: 5, name: 'Blog Platform', status: 'active' },
    { id: 6, name: 'Expense Tracker', status: 'active' },
    { id: 7, name: 'Social Feed', status: 'active' },
    { id: 8, name: 'Video Streaming', status: 'active' },
    { id: 9, name: 'Fitness Tracker', status: 'active' },
    { id: 10, name: 'Code Snippets', status: 'active' },
  ];
  res.json({ success: true, data: projects });
});

// Socket.io Events
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  socket.on('message', (data) => {
    console.log('Message received:', data);
    io.emit('message', data);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

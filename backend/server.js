const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIo = require('socket.io');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/wastemap', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/requests', require('./routes/requests'));
app.use('/api/routes', require('./routes/routes'));
app.use('/api/payments', require('./routes/payments'));

app.get('/', (req, res) => {
  res.send('WasteMap API');
});

// Socket.io connection
io.on('connection', (socket) => {
  console.log('New client connected');

  // Join room based on user role or ID
  socket.on('join', (userId) => {
    socket.join(userId);
  });

  // Handle location updates from collectors
  socket.on('locationUpdate', (data) => {
    // Broadcast location to users tracking this collector
    socket.to(data.collectorId).emit('collectorLocation', data);
  });

  // Handle request status updates
  socket.on('requestUpdate', (data) => {
    // Notify user about request status change
    socket.to(data.userId).emit('requestStatusUpdate', data);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
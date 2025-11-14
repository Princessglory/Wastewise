# WasteWise - E-Waste Pickup Platform

![WasteWise Logo](https://via.placeholder.com/150x50/0ea5e9/ffffff?text=WasteWise)

An on-demand e-waste pickup and routing platform built with the MERN stack that connects residential and commercial users with certified waste collectors across multiple service areas.

## 🌟 Features

### For Users
- **Request Creation**: Submit pickup requests with photos and location details
- **Real-time Tracking**: Track pickup status and collector location
- **Payment Processing**: Secure payment handling for services
- **Rating System**: Rate and review collectors after service completion
- **Request History**: View all past pickup requests and analytics

### For Collectors
- **Request Management**: View and accept available pickup requests
- **Route Optimization**: AI-powered multi-stop route optimization
- **Status Updates**: Update pickup status and location in real-time
- **Earnings Tracking**: Monitor earnings and performance metrics
- **Collector Verification**: Certified collector program

### For Admins
- **Platform Monitoring**: Comprehensive dashboard with key metrics
- **User Management**: Verify collectors and manage user accounts
- **Analytics**: View SDG impact metrics and platform performance
- **Service Areas**: Manage geographic service coverage
- **Reports**: Generate detailed reports and insights

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with Hooks
- **React Router** - Client-side routing
- **Redux Toolkit** - State management
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **Leaflet** - Interactive maps
- **Socket.io-client** - Real-time communication

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication and authorization
- **Socket.io** - Real-time bidirectional communication

### Additional Technologies
- **AI/ML**: TensorFlow/PyTorch for route optimization and image classification
- **Google OR-Tools**: Advanced route optimization algorithms
- **Stripe**: Payment processing
- **Cloudinary**: Image storage and processing
- **SendGrid**: Email notifications

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn package manager

### Installation

1. **Clone the repository**
    ```bash
    git clone https://github.com/Princessglory/Wastewise.git
    cd Wastewise
    ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Environment Setup**

   Copy the example environment file and configure your settings:
   ```bash
   cd ../server
   cp .env.example .env
   ```

   Update the `.env` file with your configuration:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/wastewise
   JWT_SECRET=your_super_secret_jwt_key_here
   CLIENT_URL=http://localhost:3000
   ```

5. **Start MongoDB**
   Make sure MongoDB is running on your system or update the connection string for MongoDB Atlas.

6. **Start the development servers**

   **Terminal 1 - Backend:**
   ```bash
   cd server
   npm run dev
   ```

   **Terminal 2 - Frontend:**
   ```bash
   cd client
   npm start
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📁 Project Structure

```
wastewise/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Redux store and slices
│   │   ├── utils/         # Utility functions
│   │   └── App.js
│   ├── package.json
│   └── tailwind.config.js
├── server/                 # Node.js backend
│   ├── controllers/       # Route controllers
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── middleware/       # Custom middleware
│   ├── utils/            # Utility functions
│   ├── server.js         # Main server file
│   ├── package.json
│   └── .env.example
├── docs/                  # Documentation
└── README.md
```

## 🔧 Available Scripts

### Client Scripts
```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
npm run eject      # Eject from Create React App
```

### Server Scripts
```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
npm test           # Run tests with Jest
```

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String,
  email: String,
  password: String,
  role: ['user', 'collector', 'admin'],
  phone: String,
  address: String,
  isVerified: Boolean,
  rating: Number,
  totalPickups: Number
}
```

### Request Model
```javascript
{
  user: ObjectId,
  collector: ObjectId,
  wasteType: String,
  quantity: Number,
  description: String,
  pickupAddress: String,
  preferredDate: Date,
  preferredTime: String,
  status: ['pending', 'accepted', 'in_progress', 'completed', 'cancelled'],
  images: [String],
  location: {
    lat: Number,
    lng: Number
  },
  estimatedPrice: Number,
  actualPrice: Number
}
```

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication. Tokens are stored in localStorage and included in API requests via Authorization headers.

### User Roles
- **User**: Regular users who request pickups
- **Collector**: Certified waste collectors
- **Admin**: Platform administrators

## 🗺️ API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user info
- `POST /api/auth/logout` - User logout

### Requests
- `GET /api/requests` - Get all requests (admin)
- `POST /api/requests` - Create new request
- `GET /api/requests/user` - Get user's requests
- `GET /api/requests/available` - Get available requests (collector)
- `PUT /api/requests/:id/accept` - Accept request (collector)
- `PUT /api/requests/:id/status` - Update request status

### Users
- `GET /api/users` - Get all users (admin)
- `PUT /api/users/:id/verify` - Verify collector (admin)
- `GET /api/users/collectors` - Get verified collectors

## 🤖 AI Features

### Route Optimization
- Multi-stop route planning using Google OR-Tools
- Real-time traffic and weather integration
- Fuel efficiency optimization

### Image Classification
- Automatic waste type identification
- Quality assessment of uploaded images
- Hazardous material detection

### Demand Prediction
- Historical data analysis
- Seasonal pattern recognition
- Dynamic pricing algorithms

## 📊 Monitoring & Analytics

### Key Metrics
- Total pickups completed
- User satisfaction ratings
- Collector performance
- Environmental impact (waste diverted from landfills)
- Platform revenue and growth

### Monitoring Tools
- **Sentry**: Error tracking and performance monitoring
- **Google Analytics**: User behavior and conversion tracking
- **PM2**: Process management and monitoring
- **MongoDB Atlas**: Database performance monitoring

## 🚀 Deployment

### Production Checklist
- [ ] Environment variables configured
- [ ] Database connection established
- [ ] SSL certificates installed
- [ ] Domain configured
- [ ] CDN setup for static assets
- [ ] Monitoring tools configured
- [ ] Backup strategy implemented

### Deployment Platforms
- **Frontend**: Vercel, Netlify
- **Backend**: Heroku, Railway, Render
- **Database**: MongoDB Atlas
- **File Storage**: Cloudinary, AWS S3

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- United Nations Sustainable Development Goals (SDG 11 & 12)
- Local waste management authorities
- Environmental organizations promoting e-waste recycling
- Open source community

## 📞 Support

For support, email support@wastewise.com or join our Slack community.

---

**WasteWise** - Making e-waste management sustainable, one pickup at a time. 🌱
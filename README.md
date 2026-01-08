# TechX - AI-Powered Teaching Analysis Platform

## 📚 Overview

TechX is an innovative educational technology platform that leverages artificial intelligence to analyze and improve teaching effectiveness. The system provides comprehensive feedback on teaching sessions through video analysis, speech transcription, and AI-powered evaluation.

## 🚀 Features

### Core Functionality
- **Video Upload & Processing**: Secure video upload with cloud storage integration
- **Speech-to-Text Transcription**: Real-time transcription using Google Cloud Speech API
- **AI-Powered Analysis**: Intelligent teaching evaluation using OpenAI and Groq AI models
- **Comprehensive Feedback**: Detailed insights on teaching effectiveness, clarity, engagement, and structure
- **User Authentication**: Secure login system with JWT tokens
- **Dashboard Analytics**: Visual representation of teaching performance metrics

### Technical Features
- **Real-time Processing**: Efficient video and audio processing pipeline
- **Scalable Architecture**: Microservices-based backend with MongoDB
- **Modern UI/UX**: Responsive React frontend with Tailwind CSS
- **API Integration**: Multiple AI service integrations for enhanced analysis

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI framework
- **Vite** - Fast build tool and dev server
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality component library
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Query** - Server state management
- **Radix UI** - Accessible component primitives

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **JWT** - Authentication tokens
- **Multer** - File upload handling
- **bcryptjs** - Password hashing

### AI & Cloud Services
- **OpenAI API** - Advanced language model for analysis
- **Groq API** - High-performance AI inference
- **Google Cloud Speech** - Speech-to-text transcription
- **Whisper** - Alternative speech recognition

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Nodemon** - Auto-restart development server

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MongoDB Atlas account
- Google Cloud Platform account
- OpenAI API key
- Groq API key

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/Bharani19052007/techx.git
cd techx
```

### 2. Install Dependencies

#### Backend
```bash
cd TechX/backend
npm install
```

#### Frontend
```bash
cd ../frontend
npm install
```

### 3. Environment Setup

Create a `.env` file in the `TechX/backend` directory:

```env
# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/techx?retryWrites=true&w=majority

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here

# API Keys
GROQ_API_KEY=your_groq_api_key_here
OPENAI_API_KEY=your_openai_api_key_here

# Google Cloud Speech (optional)
GOOGLE_APPLICATION_CREDENTIALS=./google-credentials.json

# Server Port
PORT=5000
```

### 4. Google Cloud Setup (Optional)

For speech-to-text functionality:

1. Create a Google Cloud project
2. Enable the Speech-to-Text API
3. Create a service account and download the JSON credentials
4. Save the credentials file as `google-credentials.json` in the backend directory

### 5. Start the Development Servers

#### Backend Server
```bash
cd TechX/backend
npm start
# or for development with auto-reload
npm run server
```

#### Frontend Server
```bash
cd TechX/frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 📁 Project Structure

```
techx/
├── TechX/
│   ├── backend/                 # Node.js/Express backend
│   │   ├── middleware/          # Express middleware
│   │   ├── models/             # MongoDB models
│   │   ├── routes/             # API routes
│   │   ├── services/           # Business logic services
│   │   ├── uploads/            # File upload directory
│   │   ├── server.js           # Main server file
│   │   └── package.json
│   └── frontend/               # React frontend
│       ├── public/             # Static assets
│       ├── src/                # React source code
│       ├── index.html          # HTML template
│       └── package.json
├── Ai train/                   # AI model training scripts
├── teaching-analysis/          # Analysis utilities
└── README.md                   # This file
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Video Management
- `POST /api/videos/upload` - Upload teaching video
- `GET /api/videos/:id` - Get video details
- `GET /api/videos/user/:userId` - Get user's videos

### Analysis
- `POST /api/analysis/start/:videoId` - Start video analysis
- `GET /api/analysis/:videoId` - Get analysis results
- `GET /api/analysis/feedback/:videoId` - Get AI feedback

## 🎯 Usage Guide

### 1. Create an Account
- Register with your email and password
- Verify your email (if implemented)

### 2. Upload Teaching Video
- Navigate to the dashboard
- Click "Upload Video"
- Select a video file from your device
- Wait for upload completion

### 3. Analyze Teaching Session
- After upload, click "Start Analysis"
- The system will process the video and generate insights
- Analysis includes:
  - Speech transcription
  - Teaching clarity assessment
  - Student engagement metrics
  - Content structure analysis
  - Overall teaching effectiveness score

### 4. Review Feedback
- Access detailed feedback in the dashboard
- View performance metrics and visualizations
- Download analysis reports (if implemented)

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- CORS protection
- File upload validation
- API rate limiting (if implemented)
- Environment variable protection

## 🧪 Testing

### Backend Tests
```bash
cd TechX/backend
npm test
```

### Frontend Tests
```bash
cd TechX/frontend
npm test
```

## 📊 Performance Monitoring

The application includes performance monitoring for:
- Video processing time
- API response times
- Database query performance
- AI model inference latency

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
```bash
cd TechX/frontend
npm run build
# Deploy the dist/ folder to your hosting provider
```

### Backend Deployment (Heroku/Railway)
```bash
cd TechX/backend
# Set environment variables in your hosting platform
# Deploy the application
```

### Environment Variables for Production
- `NODE_ENV=production`
- `MONGODB_URI` - Production MongoDB connection
- `JWT_SECRET` - Strong JWT secret
- All API keys for AI services

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙋‍♂️ Support

For support and questions:
- Create an issue in the GitHub repository
- Email: [your-email@example.com]
- Documentation: [Link to documentation]

## 🔮 Future Enhancements

- [ ] Real-time collaboration features
- [ ] Advanced analytics dashboard
- [ ] Mobile application
- [ ] Integration with Learning Management Systems (LMS)
- [ ] Multi-language support
- [ ] Advanced AI coaching features
- [ ] Peer review system
- [ ] Export to multiple formats (PDF, Excel)

## 📈 Analytics & Metrics

The platform tracks various teaching metrics:
- **Clarity Score**: Speech clarity and explanation quality
- **Engagement Index**: Student interaction and participation
- **Content Structure**: Organization and flow of teaching material
- **Pacing Analysis**: Speed and rhythm of delivery
- **Question Handling**: Response to student questions
- **Visual Aid Usage**: Effectiveness of visual materials

## 🌟 Key Benefits

- **For Educators**: Improve teaching effectiveness through data-driven insights
- **For Institutions**: Standardize teaching quality assessment
- **For Students**: Benefit from improved teaching methodologies
- **For Researchers**: Access to teaching analytics for educational research

---

**Built with ❤️ for the education community**

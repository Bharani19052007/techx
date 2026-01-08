# TechX Frontend - Merged Project

This is a unified frontend project that combines features from both **ai-tutor-insights** and **clarity-coach** projects into a single cohesive application.

## 🚀 Features

### From Clarity Coach
- **User Authentication**: Login and signup functionality
- **Dashboard**: Personal analytics and progress tracking
- **Profile Management**: User settings and preferences
- **Content Upload**: File upload for analysis
- **Results Display**: Comprehensive analysis results
- **Modern UI**: Built with shadcn/ui components

### From AI Tutor Insights
- **Teaching Analysis Dashboard**: AI-powered teaching effectiveness metrics
- **Performance Metrics**: Clarity, Pace, and Engagement scores
- **Confusion Point Detection**: Timeline-based analysis of potential student confusion
- **Content Improvement**: AI suggestions for better explanations
- **Visual Analytics**: Charts and progress indicators

## 🛠️ Tech Stack

- **Framework**: React 18.3.1 with JavaScript
- **Build Tool**: Vite 5.4.19
- **Styling**: Tailwind CSS 3.4.17
- **UI Components**: shadcn/ui with Radix UI
- **Routing**: React Router DOM 6.30.1
- **State Management**: TanStack Query 5.83.0
- **Backend Integration**: Supabase
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/            # shadcn/ui components
│   │   └── ...           # Custom components
│   ├── pages/              # Page components
│   │   ├── Landing.jsx     # Home page
│   │   ├── Login.jsx       # Authentication
│   │   ├── Signup.jsx      # User registration
│   │   ├── Dashboard.jsx   # User dashboard
│   │   ├── Upload.jsx      # Content upload
│   │   ├── Analysis.jsx    # Analysis processing
│   │   ├── Results.jsx     # Analysis results
│   │   ├── TeachingAnalysis.jsx # AI teaching insights
│   │   ├── Profile.jsx     # User profile
│   │   └── NotFound.jsx    # 404 page
│   ├── hooks/              # Custom React hooks
│   ├── lib/               # Utility functions
│   ├── integrations/       # Backend integrations
│   └── main.jsx           # Application entry point
├── public/                # Static assets
├── package.json           # Dependencies and scripts
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── README.md            # This file
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**:
   Navigate to `http://localhost:8080`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Available Routes

- `/` - Landing page
- `/login` - User login
- `/signup` - User registration
- `/dashboard` - User dashboard
- `/upload` - Content upload for analysis
- `/analysis` - Analysis processing
- `/results` - Analysis results
- `/teaching-analysis` - AI teaching insights dashboard
- `/profile` - User profile and settings
- `/*` - 404 page

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 📊 Features Integration

### Teaching Analysis Dashboard
- **Performance Metrics**: Real-time scoring of teaching effectiveness
- **Timeline Analysis**: Identification of confusion points during teaching
- **Content Suggestions**: AI-powered improvement recommendations
- **Visual Analytics**: Charts and progress indicators

### User Management
- **Authentication**: Secure login and registration
- **Profile Management**: Personal settings and preferences
- **Dashboard**: Personalized analytics and progress

### Content Analysis
- **Upload**: Support for various file formats
- **Processing**: Real-time analysis with progress indicators
- **Results**: Comprehensive analysis reports

## 🤝 Merged Project Details

This project successfully combines:
- **Clarity Coach**: User management and content analysis features
- **AI Tutor Insights**: Teaching effectiveness analytics and improvement suggestions

### Key Integration Points
- Unified routing system combining all features
- Consistent UI/UX across both project features
- Shared authentication and user management
- Integrated analytics and reporting

## 📝 Notes

- The project has been fully converted from TypeScript to JavaScript
- All shadcn/ui components are included and functional
- Both original project features are preserved and integrated
- The codebase is optimized for development and production
- Dependencies have been merged and deduplicated

---

**TechX Frontend** - Unified teaching analysis and coaching platform

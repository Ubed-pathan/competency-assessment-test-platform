# Test School Competency Assessment Platform

A comprehensive 3-step digital competency assessment platform based on Test_School standards (A1 → C2 levels).

## 🚀 Features

### Assessment System
- **3-Step Progressive Evaluation**: A1-A2 → B1-B2 → C1-C2
- **Smart Scoring System**: Automatic level assignment based on performance
- **Timer Management**: Countdown timer with auto-submit on expiration
- **Secure Assessment Environment**: Browser restriction and integrity measures
- **No Retake Policy**: Failed Step 1 (< 25%) prevents retesting

### Authentication & Security
- **JWT-based Authentication**: Access & refresh token flow
- **OTP Verification**: Email/SMS verification system
- **Role-based Access**: Admin, Student, Supervisor roles
- **Password Security**: Bcrypt hashing with configurable salt rounds
- **Rate Limiting**: API protection against abuse

### Certificate Generation
- **Automatic Certification**: Digital certificates based on highest level achieved
- **PDF Generation**: Downloadable certificates with verification codes
- **Email Delivery**: Automated certificate delivery
- **Verification System**: Public certificate verification

### Admin Dashboard
- **User Management**: Create, update, delete users with pagination
- **Question Pool Management**: 22 competencies × 6 levels = 132 questions
- **Assessment Analytics**: Performance trends and statistics
- **Certificate Management**: Issue, revoke, and reissue certificates

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Redux Toolkit** + RTK Query for state management
- **React Router** for navigation
- **Tailwind CSS** for responsive design
- **React Hook Form** for form handling
- **Redux Persist** for state persistence

### Backend
- **Node.js** + Express with TypeScript
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Nodemailer** for email services
- **Bcrypt** for password hashing
- **Express Rate Limit** for API protection
- **Helmet** for security headers
- **CORS** for cross-origin requests

## 📋 Prerequisites

- Node.js (v18.0.0 or higher)
- MongoDB (local or cloud instance)
- Git

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd assessment1
```

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Update .env with your configuration
npm run dev
```

### 3. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your MongoDB URI and other configurations
npm run dev
```

### 4. Environment Variables

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=Test School Assessment Platform
```

#### Backend (.env)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/assessment_platform
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-super-secret-refresh-jwt-key
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
ADMIN_EMAIL=admin@testschool.com
ADMIN_PASSWORD=Admin123!
```

## 🎯 Assessment Flow

### Step 1: Basic Level (A1-A2)
- 44 questions from A1 and A2 levels
- **< 25%**: Failed (no retake allowed)
- **25-49.99%**: A1 certified
- **50-74.99%**: A2 certified  
- **≥ 75%**: A2 certified + proceed to Step 2

### Step 2: Intermediate Level (B1-B2)
- 44 questions from B1 and B2 levels
- **< 25%**: Remain at A2
- **25-49.99%**: B1 certified
- **50-74.99%**: B2 certified
- **≥ 75%**: B2 certified + proceed to Step 3

### Step 3: Advanced Level (C1-C2)
- 44 questions from C1 and C2 levels
- **< 25%**: Remain at B2
- **25-49.99%**: C1 certified
- **≥ 50%**: C2 certified

## 👥 Default User Accounts

### Admin Account
- **Email**: admin@testschool.com
- **Password**: Admin123!
- **Access**: Full system administration

### Student Account
- **Email**: student@testschool.com
- **Password**: Student123!
- **Access**: Take assessments and view certificates

## 📁 Project Structure

```
assessment1/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── store/          # Redux store and slices
│   │   ├── services/       # API services (RTK Query)
│   │   ├── hooks/          # Custom React hooks
│   │   ├── utils/          # Utility functions
│   │   └── types/          # TypeScript type definitions
│   └── package.json
└── backend/                 # Node.js backend
    ├── src/
    │   ├── controllers/    # Route controllers
    │   ├── models/         # MongoDB models
    │   ├── routes/         # Express routes
    │   ├── middleware/     # Custom middleware
    │   ├── services/       # Business logic services
    │   ├── utils/          # Utility functions
    │   ├── config/         # Configuration files
    │   └── types/          # TypeScript type definitions
    └── package.json
```

## 🔧 Available Scripts

### Frontend
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Lint code
```

### Backend
```bash
npm run dev          # Start development server with nodemon
npm run build        # Compile TypeScript
npm run start        # Start production server
npm run seed         # Seed database with initial data
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh-token` - Refresh access token
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `POST /api/auth/verify-email` - Verify email address

### Assessment
- `POST /api/assessment/start` - Start new assessment
- `GET /api/assessment/current` - Get current assessment
- `POST /api/assessment/answer` - Submit answer
- `POST /api/assessment/submit` - Submit complete assessment
- `GET /api/assessment/history` - Get assessment history
- `GET /api/assessment/certificates` - Get user certificates

### Admin
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/users` - Get users (paginated)
- `POST /api/admin/users` - Create user
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/questions` - Get questions (paginated)
- `POST /api/admin/questions` - Create question
- `PUT /api/admin/questions/:id` - Update question
- `DELETE /api/admin/questions/:id` - Delete question

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark/Light Theme**: Theme switching capability
- **Loading States**: Skeleton loaders and spinners
- **Error Handling**: User-friendly error messages
- **Form Validation**: Real-time validation with helpful messages
- **Accessibility**: ARIA labels and keyboard navigation
- **Progressive Web App**: Offline capability and install prompts

## 🔒 Security Features

- **Input Validation**: Server-side validation with express-validator
- **XSS Protection**: Helmet.js security headers
- **CSRF Protection**: Built-in CSRF tokens
- **Rate Limiting**: API endpoint protection
- **Secure Headers**: Security-focused HTTP headers
- **Password Policies**: Strong password requirements
- **Session Management**: Secure JWT token handling

## 📊 Assessment Analytics

- **Performance Tracking**: Individual and aggregate statistics
- **Competency Analysis**: Strengths and weaknesses identification
- **Time Analytics**: Time spent per question and total assessment
- **Progress Monitoring**: Level progression tracking
- **Certificate Management**: Issuance and verification tracking

## 🎯 Future Enhancements

- **Mobile Application**: React Native mobile app
- **Advanced Analytics**: Machine learning insights
- **Video Proctoring**: Live monitoring during assessments
- **Multi-language Support**: Internationalization
- **Integration APIs**: Third-party system integrations
- **Advanced Reporting**: Detailed performance reports
- **Adaptive Testing**: AI-powered question selection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support and questions:
- **Email**: support@testschool.com
- **Documentation**: [View Docs](./docs)
- **Issues**: [GitHub Issues](./issues)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Test School Competency Assessment Platform** - Empowering digital competency assessment with modern technology.

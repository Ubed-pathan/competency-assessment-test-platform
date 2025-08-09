import type { Request } from 'express';
import type { Document, Types } from 'mongoose';

// User related types
enum UserRole {
  ADMIN = 'admin',
  STUDENT = 'student',
  SUPERVISOR = 'supervisor'
}

interface IUser extends Document {
  _id: Types.ObjectId;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: UserRole;
  isEmailVerified: boolean;
  isActive: boolean;
  lastLogin?: Date;
  profilePicture?: string;
  phone?: string;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other';
  address?: {
    street?: string;
    city?: string;
    state?: string;
    country?: string;
    zipCode?: string;
  };
  preferences?: {
    language?: string;
    timezone?: string;
    emailNotifications?: boolean;
    smsNotifications?: boolean;
  };
  metadata?: {
    loginAttempts?: number;
    lastLoginAttempt?: Date;
    passwordResetToken?: string;
    passwordResetExpires?: Date;
    emailVerificationToken?: string;
    emailVerificationExpires?: Date;
  };
  createdAt: Date;
  updatedAt: Date;
}

// Competency and Assessment types
enum CompetencyLevel {
  A1 = 'A1',
  A2 = 'A2',
  B1 = 'B1',
  B2 = 'B2',
  C1 = 'C1',
  C2 = 'C2'
}

enum AssessmentStep {
  STEP_1 = 1,
  STEP_2 = 2,
  STEP_3 = 3
}

enum AssessmentStatus {
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  EXPIRED = 'expired',
  FAILED = 'failed'
}

interface IQuestion extends Document {
  _id: Types.ObjectId;
  competency: string;
  level: CompetencyLevel;
  step: AssessmentStep;
  questionText: string;
  options: {
    a: string;
    b: string;
    c: string;
    d: string;
  };
  correctAnswer: 'a' | 'b' | 'c' | 'd';
  explanation?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  tags?: string[];
  isActive: boolean;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

interface IAssessment extends Document {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  step: AssessmentStep;
  questions: Types.ObjectId[];
  answers: {
    questionId: Types.ObjectId;
    selectedOption: 'a' | 'b' | 'c' | 'd';
    isCorrect: boolean;
    timeSpent: number; // in seconds
    answeredAt: Date;
  }[];
  status: AssessmentStatus;
  startedAt: Date;
  completedAt?: Date;
  timeAllowed: number; // in seconds
  timeRemaining: number; // in seconds
  score?: number; // percentage
  correctAnswers?: number;
  totalQuestions: number;
  levelAchieved?: CompetencyLevel;
  canProceedToNext: boolean;
  metadata?: {
    ipAddress?: string;
    userAgent?: string;
    browserInfo?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

interface ICertificate extends Document {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  assessmentId: Types.ObjectId;
  level: CompetencyLevel;
  score: number;
  issuedAt: Date;
  expiresAt?: Date;
  certificateNumber: string;
  verificationCode: string;
  isActive: boolean;
  downloadCount: number;
  metadata?: {
    issuerName?: string;
    issuerTitle?: string;
    templateVersion?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

// OTP related types
interface IOtp extends Document {
  _id: Types.ObjectId;
  email: string;
  phone?: string;
  otp: string;
  type: 'email_verification' | 'password_reset' | 'login' | 'phone_verification';
  expiresAt: Date;
  attempts: number;
  maxAttempts: number;
  isUsed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// API related types
interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  meta?: {
    pagination?: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
    timestamp: string;
    version: string;
  };
}

interface PaginationQuery {
  page?: number;
  limit?: number;
  sort?: string;
  order?: 'asc' | 'desc';
  search?: string;
}

// Express Request extensions
interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: UserRole;
    isEmailVerified: boolean;
  };
}

// JWT Payload
interface JWTPayload {
  id: string;
  email: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}

// Email template types
interface EmailTemplate {
  subject: string;
  html: string;
  text?: string;
}

interface EmailOptions {
  to: string;
  subject: string;
  html?: string;
  text?: string;
  template?: string;
  templateData?: Record<string, any>;
}

// Assessment analytics types
interface AssessmentAnalytics {
  totalAssessments: number;
  completedAssessments: number;
  averageScore: number;
  passRate: number;
  competencyBreakdown: {
    competency: string;
    averageScore: number;
    attemptCount: number;
  }[];
  levelDistribution: {
    level: CompetencyLevel;
    count: number;
    percentage: number;
  }[];
  timeAnalytics: {
    averageTimeSpent: number;
    fastestCompletion: number;
    slowestCompletion: number;
  };
}

// Admin dashboard stats
interface AdminStats {
  users: {
    total: number;
    active: number;
    verified: number;
    byRole: Record<UserRole, number>;
  };
  assessments: {
    total: number;
    completed: number;
    inProgress: number;
    byStep: Record<number, number>;
  };
  certificates: {
    total: number;
    active: number;
    byLevel: Record<CompetencyLevel, number>;
  };
  questions: {
    total: number;
    active: number;
    byLevel: Record<CompetencyLevel, number>;
    byStep: Record<number, number>;
  };
  recentActivity: {
    newUsers: number;
    newAssessments: number;
    newCertificates: number;
  };
}

// File upload types
interface FileUpload {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  size: number;
  destination: string;
  filename: string;
  path: string;
}

// Database connection types
interface DatabaseConfig {
  uri: string;
  options: {
    useNewUrlParser: boolean;
    useUnifiedTopology: boolean;
    maxPoolSize: number;
    serverSelectionTimeoutMS: number;
    socketTimeoutMS: number;
    family: number;
  };
}

// Environment configuration
interface AppConfig {
  port: number;
  nodeEnv: string;
  database: DatabaseConfig;
  jwt: {
    secret: string;
    refreshSecret: string;
    accessExpiresIn: string;
    refreshExpiresIn: string;
  };
  email: {
    service: string;
    host: string;
    port: number;
    secure: boolean;
    user: string;
    pass: string;
  };
  cors: {
    origin: string;
    credentials: boolean;
  };
  rateLimit: {
    windowMs: number;
    max: number;
  };
  upload: {
    dir: string;
    maxFileSize: number;
  };
  security: {
    bcryptSaltRounds: number;
    sessionSecret: string;
  };
  otp: {
    expiresIn: number;
    maxAttempts: number;
  };
}

module.exports = {
  UserRole,
  CompetencyLevel,
  AssessmentStep,
  AssessmentStatus
};

export {
  UserRole,
  CompetencyLevel,
  AssessmentStep,
  AssessmentStatus,
  IUser,
  IQuestion,
  IAssessment,
  ICertificate,
  IOtp,
  ApiResponse,
  PaginationQuery,
  AuthenticatedRequest,
  JWTPayload,
  EmailTemplate,
  EmailOptions,
  AssessmentAnalytics,
  AdminStats,
  FileUpload,
  DatabaseConfig,
  AppConfig
};

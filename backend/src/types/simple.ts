import { Document, Types } from 'mongoose';

// Basic types
export type AssessmentLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type AssessmentStep = 1 | 2 | 3;
export type AssessmentStatus = 'in_progress' | 'completed' | 'failed' | 'passed';
export type UserRole = 'student' | 'admin' | 'supervisor';

// User interface
export interface IUser extends Document {
  _id: Types.ObjectId;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  isEmailVerified: boolean;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

// Question interface
export interface IQuestion extends Document {
  _id: Types.ObjectId;
  competency: string;
  level: AssessmentLevel;
  step: AssessmentStep;
  questionText: string;
  options: string[];
  correctAnswer: number;
  points: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Answer interface
export interface IAnswer {
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
  timeSpent: number;
  points: number;
}

// Assessment interface
export interface IAssessment extends Document {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  step: AssessmentStep;
  level: AssessmentLevel;
  questions: Types.ObjectId[];
  answers: IAnswer[];
  totalQuestions: number;
  correctAnswers: number;
  totalPoints: number;
  maxPoints: number;
  percentage: number;
  timeStarted: Date;
  timeCompleted?: Date;
  totalTimeSpent: number;
  status: AssessmentStatus;
  levelAchieved?: AssessmentLevel;
  canProceedToNext: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Certificate interface
export interface ICertificate extends Document {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  level: AssessmentLevel;
  assessmentId: Types.ObjectId;
  certificateNumber: string;
  issueDate: Date;
  expiryDate?: Date;
  verificationCode: string;
  isValid: boolean;
  pdfPath?: string;
  createdAt: Date;
  updatedAt: Date;
}

// API Response interface
export interface IApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  errors?: Record<string, string>;
}

// JWT Payload interface
export interface IJWTPayload {
  userId: string;
  email: string;
  role: string;
}

// Auth Request interface
export interface IAuthRequest {
  user?: {
    userId: string;
    email: string;
    role: string;
  };
}

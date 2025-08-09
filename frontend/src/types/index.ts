// User Types
export interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export const UserRole = {
  ADMIN: 'admin',
  STUDENT: 'student',
  SUPERVISOR: 'supervisor'
} as const;

export type UserRole = typeof UserRole[keyof typeof UserRole];

// Authentication Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: UserRole;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface OTPVerification {
  email: string;
  otp: string;
}

export interface OTPRequest {
  email: string;
  type: 'email' | 'sms';
}

// Assessment Types
export const CompetencyLevel = {
  A1: 'A1',
  A2: 'A2',
  B1: 'B1',
  B2: 'B2',
  C1: 'C1',
  C2: 'C2'
} as const;

export type CompetencyLevel = typeof CompetencyLevel[keyof typeof CompetencyLevel];

export const AssessmentStep = {
  STEP_1: 1,
  STEP_2: 2,
  STEP_3: 3
} as const;

export type AssessmentStep = typeof AssessmentStep[keyof typeof AssessmentStep];

export interface Question {
  _id: string;
  title: string;
  content: string;
  options: QuestionOption[];
  correctAnswer: string;
  competency: string;
  level: CompetencyLevel;
  step: AssessmentStep;
  difficulty: number;
  createdAt: string;
  updatedAt: string;
}

export interface QuestionOption {
  id: string;
  text: string;
  isCorrect?: boolean;
}

export interface Assessment {
  _id: string;
  userId: string;
  step: AssessmentStep;
  questions: Question[];
  answers: AssessmentAnswer[];
  score: number;
  percentage: number;
  levelAchieved: CompetencyLevel | null;
  status: AssessmentStatus;
  startTime: string;
  endTime?: string;
  timeRemaining: number;
  maxTime: number;
  createdAt: string;
  updatedAt: string;
}

export interface AssessmentAnswer {
  questionId: string;
  selectedOption: string;
  isCorrect: boolean;
  timeSpent: number;
}

export const AssessmentStatus = {
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  EXPIRED: 'expired',
  FAILED: 'failed'
} as const;

export type AssessmentStatus = typeof AssessmentStatus[keyof typeof AssessmentStatus];

export interface AssessmentResult {
  assessment: Assessment;
  levelAchieved: CompetencyLevel | null;
  canProceedToNext: boolean;
  certificate?: Certificate;
}

// Certificate Types
export interface Certificate {
  _id: string;
  userId: string;
  level: CompetencyLevel;
  issueDate: string;
  certificateNumber: string;
  verificationCode: string;
  isValid: boolean;
  downloadUrl?: string;
}

// Admin Types
export interface AdminStats {
  totalUsers: number;
  totalAssessments: number;
  totalCertificates: number;
  activeAssessments: number;
  averageScore: number;
  levelDistribution: Record<CompetencyLevel, number>;
}

export interface UserManagement {
  users: User[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

// API Response Types
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Error Types
export interface ApiError {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}

// Timer Types
export interface TimerState {
  timeRemaining: number;
  isRunning: boolean;
  hasExpired: boolean;
}

// Form Types
export interface FormFieldError {
  message: string;
  type: string;
}

export interface FormErrors {
  [key: string]: FormFieldError | undefined;
}

// Component Props Types
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

// Redux State Types
export interface RootState {
  auth: AuthState;
  assessment: AssessmentState;
  admin: AdminState;
  ui: UIState;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface AssessmentState {
  currentAssessment: Assessment | null;
  assessmentHistory: Assessment[];
  certificates: Certificate[];
  isLoading: boolean;
  error: string | null;
  timer: TimerState;
}

export interface AdminState {
  stats: AdminStats | null;
  users: UserManagement | null;
  questions: Question[];
  isLoading: boolean;
  error: string | null;
}

export interface UIState {
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  notifications: Notification[];
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  createdAt: string;
}

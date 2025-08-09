import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { 
  User, 
  Question, 
  AdminStats, 
  Assessment,
  Certificate,
  ApiResponse,
  PaginatedResponse,
  PaginationParams,
  UserRole
} from '../types';

// Base query with auth header
const baseQuery = fetchBaseQuery({
  baseUrl: `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/admin`,
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as { auth?: { accessToken?: string } };
    const token = state.auth?.accessToken;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

export const adminApi = createApi({
  reducerPath: 'adminApi',
  baseQuery,
  tagTypes: ['AdminStats', 'Users', 'Questions', 'Assessments', 'Certificates'],
  endpoints: (builder) => ({
    // Get dashboard statistics
    getDashboardStats: builder.query<ApiResponse<AdminStats>, void>({
      query: () => '/stats',
      providesTags: ['AdminStats'],
    }),

    // User Management
    getUsers: builder.query<ApiResponse<PaginatedResponse<User>>, PaginationParams & { role?: UserRole }>({
      query: (params) => ({
        url: '/users',
        params,
      }),
      providesTags: ['Users'],
    }),

    getUserById: builder.query<ApiResponse<User>, string>({
      query: (id) => `/users/${id}`,
      providesTags: ['Users'],
    }),

    createUser: builder.mutation<ApiResponse<User>, Omit<User, '_id' | 'createdAt' | 'updatedAt'>>({
      query: (userData) => ({
        url: '/users',
        method: 'POST',
        body: userData,
      }),
      invalidatesTags: ['Users', 'AdminStats'],
    }),

    updateUser: builder.mutation<ApiResponse<User>, { id: string; data: Partial<User> }>({
      query: ({ id, data }) => ({
        url: `/users/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Users'],
    }),

    deleteUser: builder.mutation<ApiResponse, string>({
      query: (id) => ({
        url: `/users/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Users', 'AdminStats'],
    }),

    toggleUserStatus: builder.mutation<ApiResponse<User>, string>({
      query: (id) => ({
        url: `/users/${id}/toggle-status`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Users'],
    }),

    // Question Management
    getQuestions: builder.query<ApiResponse<PaginatedResponse<Question>>, PaginationParams & {
      competency?: string;
      level?: string;
      step?: number;
    }>({
      query: (params) => ({
        url: '/questions',
        params,
      }),
      providesTags: ['Questions'],
    }),

    getQuestionById: builder.query<ApiResponse<Question>, string>({
      query: (id) => `/questions/${id}`,
      providesTags: ['Questions'],
    }),

    createQuestion: builder.mutation<ApiResponse<Question>, Omit<Question, '_id' | 'createdAt' | 'updatedAt'>>({
      query: (questionData) => ({
        url: '/questions',
        method: 'POST',
        body: questionData,
      }),
      invalidatesTags: ['Questions', 'AdminStats'],
    }),

    updateQuestion: builder.mutation<ApiResponse<Question>, { id: string; data: Partial<Question> }>({
      query: ({ id, data }) => ({
        url: `/questions/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Questions'],
    }),

    deleteQuestion: builder.mutation<ApiResponse, string>({
      query: (id) => ({
        url: `/questions/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Questions', 'AdminStats'],
    }),

    bulkCreateQuestions: builder.mutation<ApiResponse<Question[]>, Question[]>({
      query: (questions) => ({
        url: '/questions/bulk',
        method: 'POST',
        body: { questions },
      }),
      invalidatesTags: ['Questions', 'AdminStats'],
    }),

    // Assessment Management
    getAllAssessments: builder.query<ApiResponse<PaginatedResponse<Assessment>>, PaginationParams & {
      userId?: string;
      status?: string;
      step?: number;
    }>({
      query: (params) => ({
        url: '/assessments',
        params,
      }),
      providesTags: ['Assessments'],
    }),

    getAssessmentById: builder.query<ApiResponse<Assessment>, string>({
      query: (id) => `/assessments/${id}`,
      providesTags: ['Assessments'],
    }),

    updateAssessment: builder.mutation<ApiResponse<Assessment>, { id: string; data: Partial<Assessment> }>({
      query: ({ id, data }) => ({
        url: `/assessments/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Assessments'],
    }),

    deleteAssessment: builder.mutation<ApiResponse, string>({
      query: (id) => ({
        url: `/assessments/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Assessments', 'AdminStats'],
    }),

    // Certificate Management
    getAllCertificates: builder.query<ApiResponse<PaginatedResponse<Certificate>>, PaginationParams & {
      userId?: string;
      level?: string;
    }>({
      query: (params) => ({
        url: '/certificates',
        params,
      }),
      providesTags: ['Certificates'],
    }),

    revokeCertificate: builder.mutation<ApiResponse, string>({
      query: (id) => ({
        url: `/certificates/${id}/revoke`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Certificates'],
    }),

    reissueCertificate: builder.mutation<ApiResponse<Certificate>, string>({
      query: (id) => ({
        url: `/certificates/${id}/reissue`,
        method: 'POST',
      }),
      invalidatesTags: ['Certificates'],
    }),

    // Analytics and Reports
    getUserPerformanceReport: builder.query<ApiResponse<{
      user: User;
      assessments: Assessment[];
      averageScore: number;
      improvementTrend: number[];
      strengths: string[];
      weaknesses: string[];
    }>, string>({
      query: (userId) => `/reports/user/${userId}`,
    }),

    getCompetencyAnalytics: builder.query<ApiResponse<{
      competency: string;
      totalAttempts: number;
      averageScore: number;
      passRate: number;
      difficultyRating: number;
    }[]>, void>({
      query: () => '/analytics/competencies',
    }),

    getPerformanceTrends: builder.query<ApiResponse<{
      daily: { date: string; assessments: number; averageScore: number }[];
      weekly: { week: string; assessments: number; averageScore: number }[];
      monthly: { month: string; assessments: number; averageScore: number }[];
    }>, { period: 'daily' | 'weekly' | 'monthly'; days: number }>({
      query: (params) => ({
        url: '/analytics/trends',
        params,
      }),
    }),

    // Export functionality
    exportUsers: builder.query<Blob, { format: 'csv' | 'xlsx'; filters?: Record<string, unknown> }>({
      query: (params) => ({
        url: '/export/users',
        params,
        responseHandler: (response) => response.blob(),
      }),
    }),

    exportAssessments: builder.query<Blob, { format: 'csv' | 'xlsx'; filters?: Record<string, unknown> }>({
      query: (params) => ({
        url: '/export/assessments',
        params,
        responseHandler: (response) => response.blob(),
      }),
    }),

    // System settings
    getSystemSettings: builder.query<ApiResponse<{
      maxAssessmentTime: number;
      timePerQuestion: number;
      passingScore: number;
      retryPolicy: string;
      emailNotifications: boolean;
      maintenanceMode: boolean;
    }>, void>({
      query: () => '/settings',
    }),

    updateSystemSettings: builder.mutation<ApiResponse, Record<string, unknown>>({
      query: (settings) => ({
        url: '/settings',
        method: 'PUT',
        body: settings,
      }),
    }),
  }),
});

export const {
  useGetDashboardStatsQuery,
  useGetUsersQuery,
  useGetUserByIdQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useToggleUserStatusMutation,
  useGetQuestionsQuery,
  useGetQuestionByIdQuery,
  useCreateQuestionMutation,
  useUpdateQuestionMutation,
  useDeleteQuestionMutation,
  useBulkCreateQuestionsMutation,
  useGetAllAssessmentsQuery,
  useGetAssessmentByIdQuery,
  useUpdateAssessmentMutation,
  useDeleteAssessmentMutation,
  useGetAllCertificatesQuery,
  useRevokeCertificateMutation,
  useReissueCertificateMutation,
  useGetUserPerformanceReportQuery,
  useGetCompetencyAnalyticsQuery,
  useGetPerformanceTrendsQuery,
  useLazyExportUsersQuery,
  useLazyExportAssessmentsQuery,
  useGetSystemSettingsQuery,
  useUpdateSystemSettingsMutation,
} = adminApi;

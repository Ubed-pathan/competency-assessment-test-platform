import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { 
  Assessment, 
  Question, 
  AssessmentResult, 
  Certificate,
  AssessmentStep,
  ApiResponse,
  PaginatedResponse,
  PaginationParams
} from '../types';

// Base query with auth header
const baseQuery = fetchBaseQuery({
  baseUrl: `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/assessment`,
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as { auth?: { accessToken?: string } };
    const token = state.auth?.accessToken;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

export const assessmentApi = createApi({
  reducerPath: 'assessmentApi',
  baseQuery,
  tagTypes: ['Assessment', 'Certificate', 'Question'],
  endpoints: (builder) => ({
    // Start new assessment
    startAssessment: builder.mutation<ApiResponse<Assessment>, { step: AssessmentStep }>({
      query: (data) => ({
        url: '/start',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Assessment'],
    }),

    // Get current assessment
    getCurrentAssessment: builder.query<ApiResponse<Assessment>, void>({
      query: () => '/current',
      providesTags: ['Assessment'],
    }),

    // Submit assessment answer
    submitAnswer: builder.mutation<ApiResponse<Assessment>, { 
      assessmentId: string; 
      questionId: string; 
      selectedOption: string; 
      timeSpent: number;
    }>({
      query: (data) => ({
        url: '/answer',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Assessment'],
    }),

    // Submit complete assessment
    submitAssessment: builder.mutation<ApiResponse<AssessmentResult>, { assessmentId: string }>({
      query: (data) => ({
        url: '/submit',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Assessment', 'Certificate'],
    }),

    // Get assessment history
    getAssessmentHistory: builder.query<ApiResponse<PaginatedResponse<Assessment>>, PaginationParams>({
      query: (params) => ({
        url: '/history',
        params,
      }),
      providesTags: ['Assessment'],
    }),

    // Get assessment by ID
    getAssessment: builder.query<ApiResponse<Assessment>, string>({
      query: (id) => `/assessment/${id}`,
      providesTags: ['Assessment'],
    }),

    // Get questions for practice (without starting assessment)
    getPracticeQuestions: builder.query<ApiResponse<Question[]>, { 
      step: AssessmentStep; 
      limit?: number;
    }>({
      query: (params) => ({
        url: '/practice',
        params,
      }),
      providesTags: ['Question'],
    }),

    // Get user certificates
    getCertificates: builder.query<ApiResponse<Certificate[]>, void>({
      query: () => '/certificates',
      providesTags: ['Certificate'],
    }),

    // Download certificate
    downloadCertificate: builder.mutation<Blob, string>({
      query: (certificateId) => ({
        url: `/certificate/${certificateId}/download`,
        responseHandler: (response) => response.blob(),
      }),
    }),

    // Verify certificate
    verifyCertificate: builder.query<ApiResponse<Certificate>, string>({
      query: (verificationCode) => `/certificate/verify/${verificationCode}`,
    }),

    // Get assessment statistics
    getAssessmentStats: builder.query<ApiResponse<{
      totalAttempts: number;
      completedAssessments: number;
      averageScore: number;
      bestScore: number;
      levelAchieved: string | null;
      timeSpent: number;
    }>, void>({
      query: () => '/stats',
      providesTags: ['Assessment'],
    }),

    // Resume assessment (if in progress)
    resumeAssessment: builder.mutation<ApiResponse<Assessment>, string>({
      query: (assessmentId) => ({
        url: `/resume/${assessmentId}`,
        method: 'POST',
      }),
      invalidatesTags: ['Assessment'],
    }),

    // Cancel assessment
    cancelAssessment: builder.mutation<ApiResponse, string>({
      query: (assessmentId) => ({
        url: `/cancel/${assessmentId}`,
        method: 'POST',
      }),
      invalidatesTags: ['Assessment'],
    }),
  }),
});

export const {
  useStartAssessmentMutation,
  useGetCurrentAssessmentQuery,
  useSubmitAnswerMutation,
  useSubmitAssessmentMutation,
  useGetAssessmentHistoryQuery,
  useGetAssessmentQuery,
  useGetPracticeQuestionsQuery,
  useGetCertificatesQuery,
  useDownloadCertificateMutation,
  useVerifyCertificateQuery,
  useGetAssessmentStatsQuery,
  useResumeAssessmentMutation,
  useCancelAssessmentMutation,
} = assessmentApi;

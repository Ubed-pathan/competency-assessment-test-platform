import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Assessment, Certificate } from '../../types';

export interface TimerState {
  timeRemaining: number;
  isRunning: boolean;
  hasExpired: boolean;
}

export interface AssessmentState {
  currentAssessment: Assessment | null;
  assessmentHistory: Assessment[];
  certificates: Certificate[];
  isLoading: boolean;
  error: string | null;
  timer: TimerState;
}

const initialState: AssessmentState = {
  currentAssessment: null,
  assessmentHistory: [],
  certificates: [],
  isLoading: false,
  error: null,
  timer: {
    timeRemaining: 0,
    isRunning: false,
    hasExpired: false,
  },
};

const assessmentSlice = createSlice({
  name: 'assessment',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
      if (action.payload) {
        state.error = null;
      }
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    setCurrentAssessment: (state, action: PayloadAction<Assessment | null>) => {
      state.currentAssessment = action.payload;
    },
    updateCurrentAssessment: (state, action: PayloadAction<Partial<Assessment>>) => {
      if (state.currentAssessment) {
        state.currentAssessment = { ...state.currentAssessment, ...action.payload };
      }
    },
    setAssessmentHistory: (state, action: PayloadAction<Assessment[]>) => {
      state.assessmentHistory = action.payload;
    },
    addToAssessmentHistory: (state, action: PayloadAction<Assessment>) => {
      state.assessmentHistory.push(action.payload);
    },
    setCertificates: (state, action: PayloadAction<Certificate[]>) => {
      state.certificates = action.payload;
    },
    addCertificate: (state, action: PayloadAction<Certificate>) => {
      state.certificates.push(action.payload);
    },
    // Timer actions
    setTimer: (state, action: PayloadAction<{ timeRemaining: number; isRunning: boolean }>) => {
      state.timer.timeRemaining = action.payload.timeRemaining;
      state.timer.isRunning = action.payload.isRunning;
      state.timer.hasExpired = action.payload.timeRemaining <= 0;
    },
    updateTimer: (state, action: PayloadAction<number>) => {
      state.timer.timeRemaining = action.payload;
      state.timer.hasExpired = action.payload <= 0;
      if (state.timer.hasExpired) {
        state.timer.isRunning = false;
      }
    },
    startTimer: (state) => {
      state.timer.isRunning = true;
      state.timer.hasExpired = false;
    },
    stopTimer: (state) => {
      state.timer.isRunning = false;
    },
    resetTimer: (state) => {
      state.timer = {
        timeRemaining: 0,
        isRunning: false,
        hasExpired: false,
      };
    },
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentAssessment: (state) => {
      state.currentAssessment = null;
      state.timer = {
        timeRemaining: 0,
        isRunning: false,
        hasExpired: false,
      };
    },
  },
});

export const {
  setLoading,
  setError,
  setCurrentAssessment,
  updateCurrentAssessment,
  setAssessmentHistory,
  addToAssessmentHistory,
  setCertificates,
  addCertificate,
  setTimer,
  updateTimer,
  startTimer,
  stopTimer,
  resetTimer,
  clearError,
  clearCurrentAssessment,
} = assessmentSlice.actions;

export default assessmentSlice.reducer;

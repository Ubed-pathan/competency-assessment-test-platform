import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { User, Question, AdminStats, UserManagement } from '../../types';

export interface AdminState {
  stats: AdminStats | null;
  users: UserManagement | null;
  questions: Question[];
  isLoading: boolean;
  error: string | null;
}

const initialState: AdminState = {
  stats: null,
  users: null,
  questions: [],
  isLoading: false,
  error: null,
};

const adminSlice = createSlice({
  name: 'admin',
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
    setStats: (state, action: PayloadAction<AdminStats>) => {
      state.stats = action.payload;
    },
    setUsers: (state, action: PayloadAction<UserManagement>) => {
      state.users = action.payload;
    },
    updateUser: (state, action: PayloadAction<User>) => {
      if (state.users) {
        const index = state.users.users.findIndex(user => user._id === action.payload._id);
        if (index !== -1) {
          state.users.users[index] = action.payload;
        }
      }
    },
    deleteUser: (state, action: PayloadAction<string>) => {
      if (state.users) {
        state.users.users = state.users.users.filter(user => user._id !== action.payload);
        state.users.totalCount -= 1;
      }
    },
    setQuestions: (state, action: PayloadAction<Question[]>) => {
      state.questions = action.payload;
    },
    addQuestion: (state, action: PayloadAction<Question>) => {
      state.questions.push(action.payload);
    },
    updateQuestion: (state, action: PayloadAction<Question>) => {
      const index = state.questions.findIndex(q => q._id === action.payload._id);
      if (index !== -1) {
        state.questions[index] = action.payload;
      }
    },
    deleteQuestion: (state, action: PayloadAction<string>) => {
      state.questions = state.questions.filter(q => q._id !== action.payload);
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setError,
  setStats,
  setUsers,
  updateUser,
  deleteUser,
  setQuestions,
  addQuestion,
  updateQuestion,
  deleteQuestion,
  clearError,
} = adminSlice.actions;

export default adminSlice.reducer;

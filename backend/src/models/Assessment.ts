import mongoose, { Schema } from 'mongoose';
import { IAssessment, IAnswer } from '../types/simple';

const answerSchema = new Schema<IAnswer>({
  questionId: {
    type: String,
    required: true
  },
  selectedAnswer: {
    type: Number,
    required: true
  },
  isCorrect: {
    type: Boolean,
    required: true
  },
  timeSpent: {
    type: Number,
    required: true,
    default: 0
  },
  points: {
    type: Number,
    required: true,
    default: 0
  }
}, { _id: false });

const assessmentSchema = new Schema<IAssessment>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  step: {
    type: Number,
    required: true,
    enum: [1, 2, 3]
  },
  level: {
    type: String,
    required: true,
    enum: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  },
  questions: [{
    type: Schema.Types.ObjectId,
    ref: 'Question',
    required: true
  }],
  answers: [answerSchema],
  totalQuestions: {
    type: Number,
    required: true,
    default: 0
  },
  correctAnswers: {
    type: Number,
    required: true,
    default: 0
  },
  totalPoints: {
    type: Number,
    required: true,
    default: 0
  },
  maxPoints: {
    type: Number,
    required: true,
    default: 0
  },
  percentage: {
    type: Number,
    required: true,
    default: 0,
    min: 0,
    max: 100
  },
  timeStarted: {
    type: Date,
    required: true,
    default: Date.now
  },
  timeCompleted: {
    type: Date
  },
  totalTimeSpent: {
    type: Number,
    required: true,
    default: 0
  },
  status: {
    type: String,
    required: true,
    enum: ['in_progress', 'completed', 'failed', 'passed'],
    default: 'in_progress'
  },
  levelAchieved: {
    type: String,
    enum: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  },
  canProceedToNext: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Indexes for performance
assessmentSchema.index({ userId: 1, step: 1 });
assessmentSchema.index({ status: 1 });
assessmentSchema.index({ createdAt: -1 });

// Calculate percentage when answers are updated
assessmentSchema.pre('save', function(next) {
  if (this.maxPoints > 0) {
    this.percentage = Math.round((this.totalPoints / this.maxPoints) * 100);
  }
  next();
});

export const Assessment = mongoose.model<IAssessment>('Assessment', assessmentSchema);

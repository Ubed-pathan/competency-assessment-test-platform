import mongoose, { Schema } from 'mongoose';
import { IQuestion } from '../types/simple';

const questionSchema = new Schema<IQuestion>({
  competency: {
    type: String,
    required: true,
    trim: true
  },
  level: {
    type: String,
    required: true,
    enum: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  },
  step: {
    type: Number,
    required: true,
    enum: [1, 2, 3]
  },
  questionText: {
    type: String,
    required: true,
    trim: true
  },
  options: [{
    type: String,
    required: true,
    trim: true
  }],
  correctAnswer: {
    type: Number,
    required: true,
    min: 0
  },
  points: {
    type: Number,
    required: true,
    default: 1,
    min: 1
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Indexes for performance
questionSchema.index({ level: 1, step: 1 });
questionSchema.index({ competency: 1 });
questionSchema.index({ isActive: 1 });

// Validation to ensure correctAnswer is within options range
questionSchema.pre('validate', function(next) {
  if (this.correctAnswer >= this.options.length) {
    next(new Error('Correct answer index must be within options range'));
  } else {
    next();
  }
});

export const Question = mongoose.model<IQuestion>('Question', questionSchema);

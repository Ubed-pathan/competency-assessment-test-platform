import mongoose, { Schema } from 'mongoose';
import { ICertificate } from '../types/simple';

const certificateSchema = new Schema<ICertificate>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  level: {
    type: String,
    required: true,
    enum: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  },
  assessmentId: {
    type: Schema.Types.ObjectId,
    ref: 'Assessment',
    required: true
  },
  certificateNumber: {
    type: String,
    required: true,
    unique: true
  },
  issueDate: {
    type: Date,
    required: true,
    default: Date.now
  },
  expiryDate: {
    type: Date
  },
  verificationCode: {
    type: String,
    required: true,
    unique: true
  },
  isValid: {
    type: Boolean,
    default: true
  },
  pdfPath: {
    type: String
  }
}, {
  timestamps: true
});

// Indexes for performance
certificateSchema.index({ userId: 1, level: 1 });
certificateSchema.index({ certificateNumber: 1 });
certificateSchema.index({ verificationCode: 1 });
certificateSchema.index({ isValid: 1 });

// Generate certificate number before saving
certificateSchema.pre('save', function(next) {
  if (!this.certificateNumber) {
    const year = new Date().getFullYear();
    const random = Math.random().toString(36).substr(2, 6).toUpperCase();
    this.certificateNumber = `TS${year}${this.level}${random}`;
  }
  
  if (!this.verificationCode) {
    this.verificationCode = Math.random().toString(36).substr(2, 12).toUpperCase();
  }
  
  next();
});

export const Certificate = mongoose.model<ICertificate>('Certificate', certificateSchema);

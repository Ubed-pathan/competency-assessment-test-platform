import { Request, Response } from 'express';
import { Assessment, Question, User } from '../models';
import { IApiResponse, AssessmentLevel, AssessmentStep } from '../types/simple';
import { AuthenticatedRequest } from '../middleware/auth';

export const startAssessment = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      const response: IApiResponse = {
        success: false,
        message: 'User authentication required'
      };
      res.status(401).json(response);
      return;
    }

    const { step }: { step: AssessmentStep } = req.body;

    // Validate step
    if (![1, 2, 3].includes(step)) {
      const response: IApiResponse = {
        success: false,
        message: 'Invalid assessment step'
      };
      res.status(400).json(response);
      return;
    }

    // Check if user has an active assessment
    const activeAssessment = await Assessment.findOne({
      userId,
      status: 'in_progress'
    });

    if (activeAssessment) {
      const response: IApiResponse = {
        success: false,
        message: 'You already have an active assessment. Please complete it first.'
      };
      res.status(400).json(response);
      return;
    }

    // Determine level and questions based on step
    let levels: AssessmentLevel[];
    switch (step) {
      case 1:
        levels = ['A1', 'A2'];
        break;
      case 2:
        levels = ['B1', 'B2'];
        break;
      case 3:
        levels = ['C1', 'C2'];
        break;
      default:
        levels = ['A1', 'A2'];
    }

    // Get questions for this step
    const questions = await Question.find({
      step,
      level: { $in: levels },
      isActive: true
    }).limit(44); // 44 questions per step

    if (questions.length === 0) {
      const response: IApiResponse = {
        success: false,
        message: 'No questions available for this assessment step'
      };
      res.status(404).json(response);
      return;
    }

    // Shuffle questions
    const shuffledQuestions = questions.sort(() => Math.random() - 0.5);
    const questionIds = shuffledQuestions.map(q => q._id);
    const maxPoints = shuffledQuestions.reduce((sum, q) => sum + q.points, 0);

    // Create new assessment
    const assessment = new Assessment({
      userId,
      step,
      level: levels[0], // Start with lower level
      questions: questionIds,
      totalQuestions: shuffledQuestions.length,
      maxPoints,
      timeStarted: new Date()
    });

    await assessment.save();

    // Return questions without correct answers
    const assessmentQuestions = shuffledQuestions.map(q => ({
      _id: q._id,
      competency: q.competency,
      level: q.level,
      questionText: q.questionText,
      options: q.options,
      points: q.points
    }));

    const response: IApiResponse = {
      success: true,
      message: 'Assessment started successfully',
      data: {
        assessmentId: assessment._id,
        step: assessment.step,
        totalQuestions: assessment.totalQuestions,
        maxPoints: assessment.maxPoints,
        questions: assessmentQuestions
      }
    };

    res.status(201).json(response);
  } catch (error: any) {
    console.error('Start assessment error:', error);
    const response: IApiResponse = {
      success: false,
      message: 'Failed to start assessment',
      error: error.message
    };
    res.status(500).json(response);
  }
};

export const getCurrentAssessment = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      const response: IApiResponse = {
        success: false,
        message: 'User authentication required'
      };
      res.status(401).json(response);
      return;
    }

    const assessment = await Assessment.findOne({
      userId,
      status: 'in_progress'
    }).populate('questions');

    if (!assessment) {
      const response: IApiResponse = {
        success: false,
        message: 'No active assessment found'
      };
      res.status(404).json(response);
      return;
    }

    const response: IApiResponse = {
      success: true,
      message: 'Current assessment retrieved successfully',
      data: assessment
    };

    res.status(200).json(response);
  } catch (error: any) {
    console.error('Get current assessment error:', error);
    const response: IApiResponse = {
      success: false,
      message: 'Failed to retrieve current assessment',
      error: error.message
    };
    res.status(500).json(response);
  }
};

export const getAssessmentHistory = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      const response: IApiResponse = {
        success: false,
        message: 'User authentication required'
      };
      res.status(401).json(response);
      return;
    }

    const assessments = await Assessment.find({
      userId,
      status: { $in: ['completed', 'passed', 'failed'] }
    }).sort({ createdAt: -1 });

    const response: IApiResponse = {
      success: true,
      message: 'Assessment history retrieved successfully',
      data: assessments
    };

    res.status(200).json(response);
  } catch (error: any) {
    console.error('Get assessment history error:', error);
    const response: IApiResponse = {
      success: false,
      message: 'Failed to retrieve assessment history',
      error: error.message
    };
    res.status(500).json(response);
  }
};

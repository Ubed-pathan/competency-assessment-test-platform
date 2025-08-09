import { Request, Response } from 'express';
import { User } from '../models';
import { generateAccessToken, generateRefreshToken } from '../utils/jwt';
import { IApiResponse } from '../types/simple';

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, firstName, lastName, role = 'student' } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      const response: IApiResponse = {
        success: false,
        message: 'User already exists with this email'
      };
      res.status(400).json(response);
      return;
    }

    // Create new user
    const user = new User({
      email,
      password,
      firstName,
      lastName,
      role
    });

    await user.save();

    // Generate tokens
    const payload = {
      userId: user._id.toString(),
      email: user.email,
      role: user.role
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    const response: IApiResponse = {
      success: true,
      message: 'User registered successfully',
      data: {
        user: user.toJSON(),
        tokens: {
          accessToken,
          refreshToken
        }
      }
    };

    res.status(201).json(response);
  } catch (error: any) {
    console.error('Registration error:', error);
    const response: IApiResponse = {
      success: false,
      message: 'Registration failed',
      error: error.message
    };
    res.status(500).json(response);
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      const response: IApiResponse = {
        success: false,
        message: 'Invalid email or password'
      };
      res.status(401).json(response);
      return;
    }

    // Check if user is active
    if (!user.isActive) {
      const response: IApiResponse = {
        success: false,
        message: 'Account is deactivated. Please contact administrator.'
      };
      res.status(401).json(response);
      return;
    }

    // Verify password
    const isValidPassword = await user.comparePassword(password);
    if (!isValidPassword) {
      const response: IApiResponse = {
        success: false,
        message: 'Invalid email or password'
      };
      res.status(401).json(response);
      return;
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate tokens
    const payload = {
      userId: user._id.toString(),
      email: user.email,
      role: user.role
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    const response: IApiResponse = {
      success: true,
      message: 'Login successful',
      data: {
        user: user.toJSON(),
        tokens: {
          accessToken,
          refreshToken
        }
      }
    };

    res.status(200).json(response);
  } catch (error: any) {
    console.error('Login error:', error);
    const response: IApiResponse = {
      success: false,
      message: 'Login failed',
      error: error.message
    };
    res.status(500).json(response);
  }
};

export const getProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = (req as any).user;
    
    const userData = await User.findById(user.userId);
    if (!userData) {
      const response: IApiResponse = {
        success: false,
        message: 'User not found'
      };
      res.status(404).json(response);
      return;
    }

    const response: IApiResponse = {
      success: true,
      message: 'Profile retrieved successfully',
      data: userData.toJSON()
    };

    res.status(200).json(response);
  } catch (error: any) {
    console.error('Get profile error:', error);
    const response: IApiResponse = {
      success: false,
      message: 'Failed to retrieve profile',
      error: error.message
    };
    res.status(500).json(response);
  }
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    // In a real app, you might want to blacklist the token
    const response: IApiResponse = {
      success: true,
      message: 'Logged out successfully'
    };

    res.status(200).json(response);
  } catch (error: any) {
    console.error('Logout error:', error);
    const response: IApiResponse = {
      success: false,
      message: 'Logout failed',
      error: error.message
    };
    res.status(500).json(response);
  }
};

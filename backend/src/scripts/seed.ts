import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User, Question } from '../models';
import { AssessmentLevel, AssessmentStep } from '../types/simple';

dotenv.config();

// Sample competencies for Test_School assessment
const competencies = [
  'Digital Communication',
  'Information Management',
  'Content Creation',
  'Problem Solving',
  'Digital Safety',
  'Technology Use',
  'Data Analysis',
  'Collaboration Tools',
  'Digital Literacy',
  'Online Learning',
  'Media Literacy',
  'Programming Basics',
  'Web Development',
  'Database Management',
  'Network Security',
  'Cloud Computing',
  'Mobile Development',
  'AI & Machine Learning',
  'Digital Marketing',
  'E-commerce',
  'Project Management',
  'Quality Assurance'
];

// Sample questions for each level and step
const sampleQuestions = [
  // Step 1 - A1 Level Questions
  {
    competency: 'Digital Communication',
    level: 'A1' as AssessmentLevel,
    step: 1 as AssessmentStep,
    questionText: 'What is the primary purpose of email?',
    options: ['To browse websites', 'To send and receive messages', 'To play games', 'To edit documents'],
    correctAnswer: 1,
    points: 1
  },
  {
    competency: 'Digital Communication',
    level: 'A1' as AssessmentLevel,
    step: 1 as AssessmentStep,
    questionText: 'Which of the following is used to type text on a computer?',
    options: ['Mouse', 'Monitor', 'Keyboard', 'Speaker'],
    correctAnswer: 2,
    points: 1
  },
  // Step 1 - A2 Level Questions
  {
    competency: 'Information Management',
    level: 'A2' as AssessmentLevel,
    step: 1 as AssessmentStep,
    questionText: 'What is the best way to organize files on a computer?',
    options: ['Keep all files on desktop', 'Use folders and subfolders', 'Save everything in Downloads', 'Use only one folder'],
    correctAnswer: 1,
    points: 1
  },
  {
    competency: 'Digital Safety',
    level: 'A2' as AssessmentLevel,
    step: 1 as AssessmentStep,
    questionText: 'What should you do if you receive a suspicious email?',
    options: ['Click all links to check', 'Forward it to friends', 'Delete it immediately', 'Reply asking for verification'],
    correctAnswer: 2,
    points: 1
  },
  // Step 2 - B1 Level Questions
  {
    competency: 'Content Creation',
    level: 'B1' as AssessmentLevel,
    step: 2 as AssessmentStep,
    questionText: 'Which software is best for creating presentations?',
    options: ['Notepad', 'PowerPoint', 'Calculator', 'Paint'],
    correctAnswer: 1,
    points: 1
  },
  {
    competency: 'Problem Solving',
    level: 'B1' as AssessmentLevel,
    step: 2 as AssessmentStep,
    questionText: 'What should you do first when troubleshooting a computer problem?',
    options: ['Buy a new computer', 'Restart the computer', 'Call technical support', 'Ignore the problem'],
    correctAnswer: 1,
    points: 1
  },
  // Step 2 - B2 Level Questions
  {
    competency: 'Collaboration Tools',
    level: 'B2' as AssessmentLevel,
    step: 2 as AssessmentStep,
    questionText: 'What is the advantage of using cloud-based collaboration tools?',
    options: ['They work offline only', 'Multiple people can work simultaneously', 'They are more expensive', 'They require special hardware'],
    correctAnswer: 1,
    points: 1
  },
  {
    competency: 'Data Analysis',
    level: 'B2' as AssessmentLevel,
    step: 2 as AssessmentStep,
    questionText: 'Which tool is commonly used for analyzing numerical data?',
    options: ['Word processor', 'Spreadsheet application', 'Web browser', 'Media player'],
    correctAnswer: 1,
    points: 1
  },
  // Step 3 - C1 Level Questions
  {
    competency: 'Programming Basics',
    level: 'C1' as AssessmentLevel,
    step: 3 as AssessmentStep,
    questionText: 'What is a variable in programming?',
    options: ['A type of computer', 'A storage location with a name', 'A programming language', 'A software application'],
    correctAnswer: 1,
    points: 1
  },
  {
    competency: 'Web Development',
    level: 'C1' as AssessmentLevel,
    step: 3 as AssessmentStep,
    questionText: 'Which language is primarily used for web page structure?',
    options: ['CSS', 'JavaScript', 'HTML', 'Python'],
    correctAnswer: 2,
    points: 1
  },
  // Step 3 - C2 Level Questions
  {
    competency: 'AI & Machine Learning',
    level: 'C2' as AssessmentLevel,
    step: 3 as AssessmentStep,
    questionText: 'What is machine learning?',
    options: ['Teaching computers manually', 'A subset of AI that learns from data', 'A type of hardware', 'A programming language'],
    correctAnswer: 1,
    points: 1
  },
  {
    competency: 'Cloud Computing',
    level: 'C2' as AssessmentLevel,
    step: 3 as AssessmentStep,
    questionText: 'What is the main benefit of cloud computing?',
    options: ['Higher costs', 'Limited accessibility', 'Scalability and flexibility', 'Requires local storage'],
    correctAnswer: 2,
    points: 1
  }
];

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/assessment_platform';
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

const createAdminUser = async () => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@testschool.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin123!';

    const existingAdmin = await User.findOne({ email: adminEmail });
    if (existingAdmin) {
      console.log('👤 Admin user already exists');
      return;
    }

    const admin = new User({
      email: adminEmail,
      password: adminPassword,
      firstName: 'System',
      lastName: 'Administrator',
      role: 'admin',
      isEmailVerified: true,
      isActive: true
    });

    await admin.save();
    console.log('👤 Admin user created successfully');
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
  }
};

const createSampleStudent = async () => {
  try {
    const studentEmail = 'student@testschool.com';
    const existingStudent = await User.findOne({ email: studentEmail });
    if (existingStudent) {
      console.log('🎓 Sample student already exists');
      return;
    }

    const student = new User({
      email: studentEmail,
      password: 'Student123!',
      firstName: 'John',
      lastName: 'Student',
      role: 'student',
      isEmailVerified: true,
      isActive: true
    });

    await student.save();
    console.log('🎓 Sample student created successfully');
  } catch (error) {
    console.error('❌ Error creating sample student:', error);
  }
};

const generateMoreQuestions = (baseQuestions: any[]) => {
  const allQuestions = [...baseQuestions];
  
  // Generate more questions for each level to reach 44 per step
  const levels: AssessmentLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const steps = [1, 2, 3];
  
  steps.forEach(step => {
    const stepLevels = step === 1 ? ['A1', 'A2'] : 
                     step === 2 ? ['B1', 'B2'] : 
                     ['C1', 'C2'];
    
    stepLevels.forEach(level => {
      const existingCount = allQuestions.filter(q => q.step === step && q.level === level).length;
      const needed = 22 - existingCount; // 22 questions per level per step
      
      for (let i = 0; i < needed; i++) {
        const competency = competencies[Math.floor(Math.random() * competencies.length)];
        allQuestions.push({
          competency,
          level: level as AssessmentLevel,
          step: step as AssessmentStep,
          questionText: `Sample ${level} question ${i + 1} for ${competency}?`,
          options: [
            'Option A',
            'Option B - Correct Answer',
            'Option C',
            'Option D'
          ],
          correctAnswer: 1,
          points: 1
        });
      }
    });
  });
  
  return allQuestions;
};

const seedQuestions = async () => {
  try {
    const existingQuestions = await Question.countDocuments();
    if (existingQuestions > 0) {
      console.log('📝 Questions already exist in database');
      return;
    }

    const allQuestions = generateMoreQuestions(sampleQuestions);
    await Question.insertMany(allQuestions);
    console.log(`📝 ${allQuestions.length} questions seeded successfully`);
  } catch (error) {
    console.error('❌ Error seeding questions:', error);
  }
};

const seedDatabase = async () => {
  try {
    await connectDB();
    await createAdminUser();
    await createSampleStudent();
    await seedQuestions();
    console.log('🌱 Database seeding completed successfully');
  } catch (error) {
    console.error('❌ Database seeding failed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

// Run the seeding
if (require.main === module) {
  seedDatabase();
}

export default seedDatabase;

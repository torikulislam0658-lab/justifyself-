export type SubjectId = 'physics' | 'chemistry' | 'math' | 'biology' | 'agriculture' | 'education';

export interface Chapter {
  id: string;
  title: string;
  summary: string;
  readingTime: number; // in minutes
  content: {
    sectionTitle: string;
    paragraphs: string[];
    formulas?: string[];
    diagramMarkup?: string; // special flags for drawing vector concepts
  }[];
}

export interface Question {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  topic: string;
  questionText: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Subject {
  id: SubjectId;
  name: string;
  icon: string; // lucide icon name
  color: string; // tailwind class color prefix (e.g. 'amber', 'emerald')
  description: string;
  chapters: Chapter[];
  commonFormulas?: { name: string; formula: string; description: string }[];
}

export interface ExamSession {
  id: string;
  timestamp: string;
  subjects: SubjectId[];
  totalQuestions: number;
  timeLimitMinutes: number;
  timeRemainingSeconds: number;
  isCompleted: boolean;
  questions: Question[];
  userAnswers: Record<string, number>; // questionId -> selectedIndex
}

export interface ExamRecord {
  id: string;
  timestamp: string;
  subjects: SubjectId[];
  totalQuestions: number;
  correctAnswers: number;
  percentage: number;
  timeSpentSeconds: number;
  questions: {
    questionText: string;
    options: string[];
    correctOptionIndex: number;
    userOptionIndex: number;
    explanation: string;
    subjectId: SubjectId;
    topic: string;
  }[];
}

export interface StudyNote {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  timestamp: string;
  noteText: string;
}

export interface Bookmark {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  timestamp: string;
}

export interface UserProgress {
  completedChapters: string[]; // chapterId
  bookmarkedQuestions: string[]; // questionId
  quizScores: Record<string, { timesTaken: number; highestScore: number }>; // topic or chapterId -> score info
  totalStudyTimeSeconds: number;
}

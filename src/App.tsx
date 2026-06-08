import React, { useState, useEffect } from 'react';
import { SubjectId, ExamRecord } from './types';
import DashboardView from './components/DashboardView';
import BookReaderView from './components/BookReaderView';
import MCQPracticeView from './components/MCQPracticeView';
import ExamEngineView from './components/ExamEngineView';
import Icon from './components/Icon';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'books' | 'mcq' | 'exam'>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  
  // USER PROGRESS & HISTORY STATES
  const [completedChapters, setCompletedChapters] = useState<string[]>([]);
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<string[]>([]);
  const [examHistory, setExamHistory] = useState<ExamRecord[]>([]);
  
  // PASSING FILTERS ACROSS SECTIONS
  const [practiceSubjectFilter, setPracticeSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [oldExamReview, setOldExamReview] = useState<ExamRecord | null>(null);

  // Load variables at runtime from client localStorage
  useEffect(() => {
    try {
      const savedChapters = localStorage.getItem('completed_chapters');
      if (savedChapters) setCompletedChapters(JSON.parse(savedChapters));

      const savedBookmarks = localStorage.getItem('bookmarked_questions');
      if (savedBookmarks) setBookmarkedQuestions(JSON.parse(savedBookmarks));

      const savedHistory = localStorage.getItem('exam_history');
      if (savedHistory) setExamHistory(JSON.parse(savedHistory));
    } catch (e) {
      console.error("Local storage lookup failed", e);
    }
  }, []);

  // Sync helpers
  const handleToggleChapterComplete = (chapterId: string) => {
    setCompletedChapters((prev) => {
      const newChapters = prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId];
      localStorage.setItem('completed_chapters', JSON.stringify(newChapters));
      return newChapters;
    });
  };

  const handleToggleBookmarkQuestion = (questionId: string) => {
    setBookmarkedQuestions((prev) => {
      const newBookmarks = prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId];
      localStorage.setItem('bookmarked_questions', JSON.stringify(newBookmarks));
      return newBookmarks;
    });
  };

  const handleSaveExamRecord = (record: ExamRecord) => {
    setExamHistory((prev) => {
      const newHistory = [record, ...prev];
      localStorage.setItem('exam_history', JSON.stringify(newHistory));
      return newHistory;
    });
  };

  const handleEraseHistory = () => {
    if (confirm("Are you absolutely sure you want to clear your entire historic exam log? This action is permanent.")) {
      setExamHistory([]);
      localStorage.removeItem('exam_history');
    }
  };

  // Cross-view routing triggers
  const handleNavigateWithFilters = (tabId: 'dashboard' | 'books' | 'mcq' | 'exam', extraParam?: any) => {
    if (tabId === 'mcq') {
      setPracticeSubjectFilter(extraParam || 'all');
    }
    setOldExamReview(null); // Clear any open reviews
    setActiveTab(tabId);
  };

  const handleReviewOldExamScorecard = (rec: ExamRecord) => {
    setOldExamReview(rec);
    setActiveTab('exam');
  };

  // Computed header text based on activeTab
  const workspaceHead = {
    dashboard: { title: "Student Progress Dashboard", subtitle: "Real-time metrics, completed sections tracker, and exam results ledger." },
    books: { title: "Curriculum Syllabus Library", subtitle: "Access comprehensive textbooks, mathematical formulas, and offline diagrams." },
    mcq: { title: "Offline MCQ Prep Engine", subtitle: "Develop rapid mental processing through instant-feedback flashcards." },
    exam: { title: "Lockdown Examination Board", subtitle: "Test preparation system designed to monitor timing constraints and mock performance values." }
  }[activeTab];

  return (
    <div id="edu-prep-desktop-app" className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col md:flex-row font-sans selection:bg-slate-200 md:border-8 md:border-white">
      
      {/* 1. Mobile Top Status & Navigation Bar Header */}
      <header className="md:hidden flex items-center justify-between bg-[#0F172A] text-white px-5 py-4 border-b border-white/10 sticky top-0 z-40">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-blue-500 rounded-xs rotate-45 flex items-center justify-center">
            <span className="text-white font-black -rotate-45 text-sm">EP</span>
          </div>
          <div>
            <span className="text-xs font-black tracking-tight uppercase text-white block">
              EduMatrix Desk
            </span>
            <span className="text-[9px] text-slate-400 font-mono tracking-widest block uppercase leading-none">
              Offline Suite
            </span>
          </div>
        </div>
        
        <button 
          onClick={() => setMobileMenuOpen(prev => !prev)}
          id="btn-toggle-mobile-menu"
          className="p-1 text-slate-300 hover:text-white cursor-pointer"
        >
          <Icon name={mobileMenuOpen ? "ChevronUp" : "Sliders"} size={20} />
        </button>
      </header>

      {/* 2. Responsive Sliding Left Drawer / Sidebar Navigation Panel */}
      <nav className={`${
        mobileMenuOpen ? 'flex' : 'hidden'
      } md:flex w-full md:w-64 bg-[#0F172A] text-white flex-col shrink-0 sticky top-0 z-50 md:h-screen h-auto overflow-y-auto`}>
        
        {/* Brand Container with geometric rotation */}
        <div className="p-8 pb-5 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-xs rotate-45 flex items-center justify-center shrink-0">
              <span className="text-white font-black -rotate-45 text-md">E</span>
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight uppercase leading-tight font-display text-white">EduMatrix</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono font-medium mt-0.5">Offline Academic Suite</p>
            </div>
          </div>
        </div>

        {/* Modular Navigation List links */}
        <div className="flex-1 py-8 px-4 flex flex-col gap-1.5 justify-start">
          
          <button
            id="tab-control-books"
            onClick={() => { handleNavigateWithFilters('books'); setMobileMenuOpen(false); }}
            className={`px-4 py-3 text-xs uppercase tracking-wider font-bold flex items-center gap-3 border-l-4 transition-all hover:bg-slate-800 rounded-sm cursor-pointer ${
              activeTab === 'books'
                ? 'bg-blue-600/90 hover:bg-blue-600 text-white border-l-sky-400'
                : 'border-transparent text-slate-300 hover:text-white'
            }`}
          >
            <div className={`w-2 h-2 rounded-full shrink-0 ${activeTab === 'books' ? 'bg-white' : 'bg-slate-600'}`}></div>
            Curriculum Library
          </button>

          <button
            id="tab-control-mcq"
            onClick={() => { handleNavigateWithFilters('mcq'); setMobileMenuOpen(false); }}
            className={`px-4 py-3 text-xs uppercase tracking-wider font-bold flex items-center gap-3 border-l-4 transition-all hover:bg-slate-800 rounded-sm cursor-pointer ${
              activeTab === 'mcq'
                ? 'bg-blue-600/90 hover:bg-blue-600 text-white border-l-sky-400'
                : 'border-transparent text-slate-300 hover:text-white'
            }`}
          >
            <div className={`w-2 h-2 rounded-full shrink-0 ${activeTab === 'mcq' ? 'bg-white' : 'bg-slate-600'}`}></div>
            MCQ Practice
          </button>

          <button
            id="tab-control-exam"
            onClick={() => { handleNavigateWithFilters('exam'); setMobileMenuOpen(false); }}
            className={`px-4 py-3 text-xs uppercase tracking-wider font-bold flex items-center gap-3 border-l-4 transition-all hover:bg-slate-800 rounded-sm cursor-pointer ${
              activeTab === 'exam'
                ? 'bg-blue-600/90 hover:bg-blue-600 text-white border-l-sky-400'
                : 'border-transparent text-slate-300 hover:text-white'
            }`}
          >
            <div className={`w-2 h-2 rounded-full shrink-0 ${activeTab === 'exam' ? 'bg-white' : 'bg-slate-600'}`}></div>
            Exam Center
          </button>

          <button
            id="tab-control-dashboard"
            onClick={() => { handleNavigateWithFilters('dashboard'); setMobileMenuOpen(false); }}
            className={`px-4 py-3 text-xs uppercase tracking-wider font-bold flex items-center gap-3 border-l-4 transition-all hover:bg-slate-800 rounded-sm cursor-pointer ${
              activeTab === 'dashboard'
                ? 'bg-blue-600/90 hover:bg-blue-600 text-white border-l-sky-400'
                : 'border-transparent text-slate-300 hover:text-white'
            }`}
          >
            <div className={`w-2 h-2 rounded-full shrink-0 ${activeTab === 'dashboard' ? 'bg-white' : 'bg-slate-600'}`}></div>
            Student Progress
          </button>

        </div>

        {/* Offline Admin profile badge container */}
        <div className="p-6 bg-slate-900 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-700 rounded-full border border-slate-500 overflow-hidden flex items-center justify-center font-display font-semibold text-slate-300 text-xs shrink-0">
              ADM
            </div>
            <div>
              <p className="text-xs font-black uppercase text-white truncate max-w-[130px]" title="jonalabeden.6454@gmail.com">
                Admin Student
              </p>
              <p className="text-[9px] text-emerald-400 font-mono tracking-wider">STATUS: OFFLINE</p>
            </div>
          </div>
        </div>

      </nav>

      {/* 3. Main Workspace Area */}
      <main className="flex-1 min-w-0 min-h-screen md:min-h-0 flex flex-col p-4 sm:p-6 lg:p-8 overflow-y-auto">
        
        {/* Workspace Dynamic Header block matched to design */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 border-b-2 border-slate-200 pb-6 shrink-0">
          <div>
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">
              {workspaceHead.title}
            </h2>
            <p className="text-slate-500 font-semibold text-xs tracking-wide">
              {workspaceHead.subtitle}
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            {/* Storage Metric Indicator Box */}
            <div className="bg-white border-2 border-slate-200 px-6 py-2.5 flex flex-col items-start lg:items-end rounded-none shrink-0 shadow-2xs">
              <span className="text-[9px] uppercase font-black text-slate-400 tracking-wider">Device Sync Frame</span>
              <span className="text-sm font-mono font-bold text-slate-800">Local Sandbox (100%)</span>
            </div>
            
            <div className="bg-slate-900 text-white px-5 py-3 font-bold uppercase tracking-wider text-[11px] rounded-none shadow-sm flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Secure Database Lock
            </div>
          </div>
        </header>

        {/* 4. Active view mount block */}
        <div className="flex-1">
          {activeTab === 'dashboard' && (
            <DashboardView
              completedChapters={completedChapters}
              bookmarkedQuestions={bookmarkedQuestions}
              examHistory={examHistory}
              onEraseHistory={handleEraseHistory}
              onNavigateToTab={handleNavigateWithFilters}
              onReviewOldExam={handleReviewOldExamScorecard}
            />
          )}

          {activeTab === 'books' && (
            <BookReaderView
              completedChapters={completedChapters}
              toggleChapterComplete={handleToggleChapterComplete}
              onStartPractice={(subId) => handleNavigateWithFilters('mcq', subId)}
            />
          )}

          {activeTab === 'mcq' && (
            <MCQPracticeView
              bookmarkedQuestions={bookmarkedQuestions}
              toggleBookmarkQuestion={handleToggleBookmarkQuestion}
              selectedSubjectFilter={practiceSubjectFilter}
            />
          )}

          {activeTab === 'exam' && (
            <div>
              {oldExamReview ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <button
                      onClick={() => setOldExamReview(null)}
                      id="btn-back-history-logs"
                      className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-700 hover:text-slate-950 transition-colors py-2 px-4 bg-white border-2 border-slate-900 rounded-none cursor-pointer"
                    >
                      <Icon name="ChevronLeft" size={13} />
                      Back to History Logs
                    </button>
                    <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                      Archived Score Check
                    </span>
                  </div>
                  
                  {/* Visual scorecard review pane */}
                  <ExamEngineView 
                    onSaveExamRecord={handleSaveExamRecord} 
                    historicRecord={oldExamReview}
                    onCloseHistoricReview={() => setOldExamReview(null)}
                  />
                </div>
              ) : (
                <ExamEngineView onSaveExamRecord={handleSaveExamRecord} />
              )}
            </div>
          )}
        </div>

        {/* Humble Footer with solid signature border */}
        <footer className="mt-16 border-t-2 border-slate-200 pt-6 text-[10px] uppercase font-mono font-semibold tracking-wider text-slate-400">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <p>© {new Date().getFullYear()} Subject Prep Desk. All program syllabus elements and MCQ banks are hosted offline.</p>
            <p className="text-[10px] text-slate-500 font-bold bg-slate-100 px-2 py-1 border border-slate-200 uppercase tracking-wider">
              EduMatrix V1.2.0
            </p>
          </div>
        </footer>

      </main>

    </div>
  );
}

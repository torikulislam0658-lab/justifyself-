import React, { useMemo } from 'react';
import { SUBJECTS_DATA, QUESTIONS_DATA } from '../data';
import { SubjectId, ExamRecord, UserProgress } from '../types';
import Icon from './Icon';

interface DashboardViewProps {
  completedChapters: string[];
  bookmarkedQuestions: string[];
  examHistory: ExamRecord[];
  onEraseHistory: () => void;
  onNavigateToTab: (tabId: 'books' | 'mcq' | 'exam', extraParam?: any) => void;
  onReviewOldExam: (record: ExamRecord) => void;
}

export default function DashboardView({
  completedChapters,
  bookmarkedQuestions,
  examHistory,
  onEraseHistory,
  onNavigateToTab,
  onReviewOldExam,
}: DashboardViewProps) {
  
  // Calculate stats
  const totalChapters = useMemo(() => {
    return SUBJECTS_DATA.reduce((acc, current) => acc + current.chapters.length, 0);
  }, []);

  const chaptersReadRatio = totalChapters > 0 ? Math.round((completedChapters.length / totalChapters) * 100) : 0;

  // Track simple study metrics
  const aggregateScore = useMemo(() => {
    if (examHistory.length === 0) return 0;
    const totalPercentage = examHistory.reduce((acc, curr) => acc + curr.percentage, 0);
    return Math.round(totalPercentage / examHistory.length);
  }, [examHistory]);

  const bestSubject = useMemo(() => {
    // Determine subject with highest correct percentage in history
    if (examHistory.length === 0) return 'None Yet';
    const subRates: Record<SubjectId, { correct: number; total: number }> = {
      physics: { correct: 0, total: 0 },
      chemistry: { correct: 0, total: 0 },
      math: { correct: 0, total: 0 },
      biology: { correct: 0, total: 0 },
      agriculture: { correct: 0, total: 0 },
      education: { correct: 0, total: 0 },
    };

    examHistory.forEach((rec) => {
      rec.questions.forEach((q) => {
        if (subRates[q.subjectId]) {
          subRates[q.subjectId].total += 1;
          if (q.userOptionIndex === q.correctOptionIndex) {
            subRates[q.subjectId].correct += 1;
          }
        }
      });
    });

    let bestId: SubjectId | 'None Yet' = 'None Yet';
    let maxRate = -1;

    (Object.keys(subRates) as SubjectId[]).forEach((id) => {
      const stats = subRates[id];
      if (stats.total > 0) {
        const rate = stats.correct / stats.total;
        if (rate > maxRate) {
          maxRate = rate;
          bestId = id;
        }
      }
    });

    if (bestId === 'None Yet') return 'None Yet';
    return SUBJECTS_DATA.find((s) => s.id === bestId)?.name || 'None Yet';
  }, [examHistory]);

  return (
    <div id="dashboard-root" className="space-y-6">
      
      {/* Welcome Hero Panel */}
      <div className="bg-white border-2 border-slate-200 rounded-none p-6 lg:p-8 shadow-sm relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 mt-2 max-w-lg text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-slate-100 border border-slate-200 px-3 py-1 rounded-none text-[10px] font-mono font-bold uppercase text-slate-700 tracking-wider">
            <Icon name="Sparkles" size={13} className="text-amber-600" />
            Subject Prep and Exam Desk (Offline Hub)
          </div>
          <h1 className="text-xl lg:text-3xl font-black text-slate-900 tracking-tight uppercase font-display leading-tight">
            Scholastic Examination Desk
          </h1>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            Master 6 crucial program scopes including Physics, Chemistry, Math, Biology, Agriculture, and Education pedagogy. Utilize modular chapter books, bookmark key MCQs, and configure custom timed simulation boards.
          </p>
        </div>

        {/* Big CTA Buttons Panel */}
        <div className="flex flex-col sm:flex-row gap-2.5 shrink-0 w-full sm:w-auto">
          <button
            onClick={() => onNavigateToTab('books')}
            id="btn-quick-study"
            className="flex-1 sm:flex-initial py-3.5 px-6 bg-slate-900 hover:bg-slate-800 text-white font-extrabold rounded-none text-xs tracking-wider uppercase transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer border-2 border-slate-900"
          >
            <Icon name="BookOpen" size={13} />
            Study Program Books
          </button>
          <button
            onClick={() => onNavigateToTab('exam')}
            id="btn-quick-exam"
            className="flex-1 sm:flex-initial py-3.5 px-6 bg-white hover:bg-slate-50 border-2 border-slate-900 text-slate-900 font-extrabold rounded-none text-xs tracking-wider uppercase transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <Icon name="GraduationCap" size={13} />
            Configure Separate Exam
          </button>
        </div>
      </div>

      {/* Metrics Grid widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Textbook Read widget */}
        <div className="bg-white border-2 border-slate-200 rounded-none p-5 shadow-sm flex items-start justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold block font-mono">Books Completed</span>
            <span className="text-2xl font-mono font-bold text-slate-900">
              {completedChapters.length} <span className="text-xs text-slate-400">/</span> {totalChapters}
            </span>
            <p className="text-[10px] text-slate-500 font-mono mt-0.5">{chaptersReadRatio}% syllabus content read</p>
          </div>
          <div className="p-2.5 bg-[#0F172A] text-white rounded-none">
            <Icon name="CheckCircle2" size={16} />
          </div>
        </div>

        {/* Mean percentage widget */}
        <div className="bg-white border-2 border-slate-200 rounded-none p-5 shadow-sm flex items-start justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold block font-mono">Avg Exam score</span>
            <span className="text-2xl font-mono font-bold text-slate-900">
              {aggregateScore}%
            </span>
            <p className="text-[10px] text-slate-500 font-mono mt-0.5">{examHistory.length} total boards logged</p>
          </div>
          <div className="p-2.5 bg-[#0F172A] text-white rounded-none">
            <Icon name="TrendingUp" size={16} />
          </div>
        </div>

        {/* Favorite Subject widget */}
        <div className="bg-white border-2 border-slate-200 rounded-none p-5 shadow-sm flex items-start justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold block font-mono">Top Performing Area</span>
            <span className="text-sm font-black text-slate-900 block pt-1.5 truncate max-w-[130px] uppercase tracking-tight">
              {bestSubject}
            </span>
            <p className="text-[10px] text-slate-500 font-mono mt-1">Calculated from correct rates</p>
          </div>
          <div className="p-2.5 bg-[#0F172A] text-white rounded-none">
            <Icon name="Award" size={16} />
          </div>
        </div>

        {/* Bookmarks count widget */}
        <div className="bg-white border-2 border-slate-200 rounded-none p-5 shadow-sm flex items-start justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold block font-mono">Bookmarked Items</span>
            <span className="text-2xl font-mono font-bold text-slate-900">
              {bookmarkedQuestions.length}
            </span>
            <p className="text-[10px] text-slate-500 font-mono mt-0.5">Key MCQs flagged for reviews</p>
          </div>
          <div className="p-2.5 bg-[#0F172A] text-white rounded-none">
            <Icon name="Bookmark" size={16} />
          </div>
        </div>

      </div>

      {/* Program Books Quick Links Grid */}
      <div className="space-y-3">
        <h2 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest pl-1">
          Explore Program Revision Books & Mock Banks
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SUBJECTS_DATA.map((sub) => {
            const countMCQ = QUESTIONS_DATA.filter((q) => q.subjectId === sub.id).length;
            const completedCount = sub.chapters.filter((ch) => completedChapters.includes(ch.id)).length;
            
            // Map subjects to corresponding solid theme colors from Geometric Balance demo index
            const borderColors: Record<SubjectId, string> = {
              physics: 'border-b-blue-600',
              chemistry: 'border-b-emerald-600',
              math: 'border-b-indigo-600',
              biology: 'border-b-red-600',
              agriculture: 'border-b-amber-600',
              education: 'border-b-purple-600',
            };

            const subHeadingColors: Record<SubjectId, string> = {
              physics: 'text-blue-700 bg-blue-50',
              chemistry: 'text-emerald-700 bg-emerald-50',
              math: 'text-indigo-700 bg-indigo-50',
              biology: 'text-red-700 bg-red-50',
              agriculture: 'text-amber-700 bg-amber-50',
              education: 'text-purple-700 bg-purple-50',
            };

            const progressColors: Record<SubjectId, string> = {
              physics: 'bg-blue-600',
              chemistry: 'bg-emerald-600',
              math: 'bg-indigo-600',
              biology: 'bg-red-600',
              agriculture: 'bg-amber-600',
              education: 'bg-purple-600',
            };

            return (
              <div key={sub.id} className={`bg-white border-2 border-slate-200 border-b-4 ${borderColors[sub.id]} rounded-none p-5 shadow-sm flex flex-col justify-between space-y-4`}>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-tight text-slate-900">
                      <div className={`p-1.5 rounded-none ${subHeadingColors[sub.id]}`}>
                        <Icon name={sub.icon} size={14} />
                      </div>
                      {sub.name}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-400">
                      {completedCount} / {sub.chapters.length} READ
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-550 leading-relaxed line-clamp-2">
                    {sub.description}
                  </p>
                </div>

                <div className="space-y-3.5 border-t border-slate-100 pt-3.5">
                  {/* Miniature progress bar representation */}
                  <div className="w-full bg-slate-100 h-1.5 rounded-none overflow-hidden">
                    <div
                      className={`${progressColors[sub.id]} h-full rounded-none`}
                      style={{ width: `${Math.round((completedCount / sub.chapters.length) * 100)}%` }}
                    ></div>
                  </div>

                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-[10px] font-mono text-slate-450 font-bold uppercase">{countMCQ} MCQs Available</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onNavigateToTab('books', sub.id)}
                        id={`btn-studylink-${sub.id}`}
                        className="px-2.5 py-1 text-[10px] uppercase tracking-wider font-extrabold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors rounded-none border border-slate-200"
                      >
                        Study Book
                      </button>
                      <button
                        onClick={() => onNavigateToTab('mcq', sub.id)}
                        id={`btn-practicelink-${sub.id}`}
                        className="px-2.5 py-1 text-[10px] uppercase tracking-wider font-extrabold text-white bg-slate-900 hover:bg-slate-800 transition-colors rounded-none"
                      >
                        Practice Bank
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Examination History Log block - Separate system records */}
      <div className="bg-white border-2 border-slate-200 rounded-none p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 mb-4">
          <h3 className="font-black text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
            <Icon name="History" className="text-slate-500" size={16} />
            Historic Objective Exam Log
          </h3>

          {examHistory.length > 0 && (
            <button
              onClick={onEraseHistory}
              id="btn-erase-history"
              className="text-[10px] font-bold text-red-650 hover:text-red-750 font-mono uppercase tracking-wider transition-colors flex items-center gap-1"
            >
              <Icon name="Trash" size={11} />
              Clear Performance Log
            </button>
          )}
        </div>

        {examHistory.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse font-sans">
              <thead>
                <tr className="border-b-2 border-slate-200 text-slate-450 font-mono text-[10px] uppercase font-bold">
                  <th className="py-2.5 font-black">Exam Date & Time</th>
                  <th className="py-2.5 font-black">Subjects Area</th>
                  <th className="py-2.5 font-black text-center">Questions</th>
                  <th className="py-2.5 font-black text-center">Score Grade</th>
                  <th className="py-2.5 font-black text-center">Time Used</th>
                  <th className="py-2.5 font-black text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {examHistory.map((rec) => (
                  <tr key={rec.id} className="border-b border-slate-100 hover:bg-slate-50_5 transition-all">
                    <td className="py-3 font-semibold text-slate-800">
                      {new Date(rec.timestamp).toLocaleDateString()}
                      <span className="text-[10px] text-slate-400 block font-mono">
                        {new Date(rec.timestamp).toLocaleTimeString()}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="flex flex-wrap gap-1 max-w-[280px]">
                        {rec.subjects.map((subId) => (
                          <span
                            key={subId}
                            className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded-none text-[9px] font-black uppercase tracking-wider border border-slate-200"
                          >
                            {subId}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 text-center font-mono font-semibold text-slate-600">
                      {rec.correctAnswers} / {rec.totalQuestions}
                    </td>
                    <td className="py-3 text-center">
                      <span className={`inline-block px-2.5 py-0.5 rounded-none font-mono text-[10px] font-black ${
                        rec.percentage >= 60
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-250'
                          : 'bg-rose-100 text-rose-800 border border-rose-250'
                      }`}>
                        {rec.percentage}%
                      </span>
                    </td>
                    <td className="py-3 text-center font-mono text-slate-600">
                      {Math.floor(rec.timeSpentSeconds / 60)}m {rec.timeSpentSeconds % 60}s
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => onReviewOldExam(rec)}
                        id={`btn-review-exam-log-${rec.id}`}
                        className="text-[11px] font-bold uppercase tracking-wider text-slate-900 bg-white hover:bg-slate-50 px-3 py-1.5 rounded-none border-2 border-slate-900 transition-colors cursor-pointer"
                      >
                        Review Scorecard
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 p-6 bg-slate-50 border-2 border-dashed border-slate-200 rounded-none">
            <Icon name="GraduationCap" className="mx-auto text-slate-300 mb-2.5" size={28} />
            <h4 className="font-black text-slate-900 text-xs mb-0.5 uppercase tracking-wide">No Historic Records Detected</h4>
            <p className="text-[11px] text-slate-500 max-w-sm mx-auto mb-3.5">
              Launch a timed exam simulation to review comprehensive metrics reports and compile mistake records over time.
            </p>
            <button
              onClick={() => onNavigateToTab('exam')}
              id="btn-navigate-exam-cta"
              className="px-4 py-2 bg-slate-900 text-white rounded-none text-[10px] font-bold uppercase tracking-wider hover:bg-slate-800 transition-colors flex items-center gap-1.5 mx-auto cursor-pointer border-2 border-slate-900"
            >
              <Icon name="Play" size={11} />
              Set Up First Board Exam
            </button>
          </div>
        )}
      </div>

    </div>
  );
}

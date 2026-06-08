import React, { useState, useMemo } from 'react';
import { QUESTIONS_DATA, SUBJECTS_DATA } from '../data';
import { SubjectId, Question } from '../types';
import Icon from './Icon';

interface MCQPracticeViewProps {
  bookmarkedQuestions: string[];
  toggleBookmarkQuestion: (questionId: string) => void;
  selectedSubjectFilter?: SubjectId | 'all';
}

export default function MCQPracticeView({
  bookmarkedQuestions,
  toggleBookmarkQuestion,
  selectedSubjectFilter = 'all',
}: MCQPracticeViewProps) {
  const [activeSubject, setActiveSubject] = useState<SubjectId | 'all'>(selectedSubjectFilter);
  const [activeDifficulty, setActiveDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [statistics, setStatistics] = useState({ correct: 0, total: 0 });

  // Reset active subject filter when prop changes
  React.useEffect(() => {
    setActiveSubject(selectedSubjectFilter);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
  }, [selectedSubjectFilter]);

  // Filter practice questions list
  const filteredQuestions = useMemo(() => {
    return QUESTIONS_DATA.filter((q) => {
      const matchSubject = activeSubject === 'all' || q.subjectId === activeSubject;
      const matchDiff = activeDifficulty === 'all' || q.difficulty === activeDifficulty;
      return matchSubject && matchDiff;
    });
  }, [activeSubject, activeDifficulty]);

  // Handle option select
  const handleOptionSelect = (optionIdx: number, correctIdx: number) => {
    if (isAnswered) return; // Prevent double selecting
    setSelectedOption(optionIdx);
    setIsAnswered(true);

    const isCorrect = optionIdx === correctIdx;
    setStatistics((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    setCurrentIndex((prev) => (prev + 1) % filteredQuestions.length);
  };

  const handlePrev = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    setCurrentIndex((prev) => (prev - 1 + filteredQuestions.length) % filteredQuestions.length);
  };

  const currentQuestion: Question | undefined = filteredQuestions[currentIndex];

  const handleResetStats = () => {
    setStatistics({ correct: 0, total: 0 });
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const currentSubjectInfo = currentQuestion
    ? SUBJECTS_DATA.find((s) => s.id === currentQuestion.subjectId)
    : null;

  return (
    <div id="mcq-practice-root" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      
      {/* Filters Column */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white border-2 border-slate-200 rounded-none p-5 shadow-sm animate-fade-in">
          <h3 className="font-extrabold text-slate-900 text-xs flex items-center gap-1.5 border-b-2 border-slate-100 pb-3 mb-4 uppercase tracking-wider font-display">
            <Icon name="Sliders" className="text-slate-500" size={15} />
            Practice Parameters
          </h3>

          {/* Subject Filter */}
          <div className="space-y-2 mb-4">
            <label className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Subject Category</label>
            <div className="grid grid-cols-1 gap-1.5">
              <button
                id="btn-filter-subject-all"
                onClick={() => { setActiveSubject('all'); setCurrentIndex(0); setSelectedOption(null); setIsAnswered(false); }}
                className={`w-full text-left px-3.5 py-2.5 rounded-none border-2 text-xs font-black uppercase tracking-wide transition-all flex items-center justify-between cursor-pointer ${
                  activeSubject === 'all'
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Icon name="BookOpen" size={14} />
                  Combined Subjects
                </span>
                <span className="text-[9px] font-mono font-bold opacity-75">({QUESTIONS_DATA.length} Qs)</span>
              </button>

              {SUBJECTS_DATA.map((sub) => (
                <button
                  key={sub.id}
                  id={`btn-filter-subject-${sub.id}`}
                  onClick={() => { setActiveSubject(sub.id); setCurrentIndex(0); setSelectedOption(null); setIsAnswered(false); }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-none border-2 text-xs font-black uppercase tracking-wide transition-all flex items-center justify-between cursor-pointer ${
                    activeSubject === sub.id
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-705'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon name={sub.icon} size={14} />
                    {sub.name}
                  </span>
                  <span className="text-[9px] font-mono font-bold opacity-75">
                    ({QUESTIONS_DATA.filter(q => q.subjectId === sub.id).length} Qs)
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty Filter */}
          <div className="space-y-2">
            <label className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Level Filter</label>
            <div className="grid grid-cols-2 gap-1.55 font-mono">
              {(['all', 'easy', 'medium', 'hard'] as const).map((diff) => (
                <button
                  key={diff}
                  id={`btn-filter-diff-${diff}`}
                  onClick={() => { setActiveDifficulty(diff); setCurrentIndex(0); setSelectedOption(null); setIsAnswered(false); }}
                  className={`px-3 py-2 rounded-none border-2 text-[10px] font-black uppercase tracking-widest transition-all text-center cursor-pointer ${
                    activeDifficulty === diff
                      ? 'bg-slate-800 border-slate-800 text-white'
                      : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-650'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Practice Session Statistics card */}
        <div className="bg-white border-2 border-slate-200 rounded-none p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-1.5">
            <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5 uppercase tracking-wider">
              <Icon name="Award" className="text-slate-400" size={15} />
              Session Score
            </h4>
            <button
              onClick={handleResetStats}
              id="btn-reset-practice-stats"
              className="text-[10px] font-black uppercase font-mono text-rose-650 hover:text-rose-700 transition-colors tracking-wide cursor-pointer"
            >
              Reset Statistics
            </button>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black font-mono tracking-tight text-slate-900 pb-1">
              {statistics.correct} <span className="text-sm text-slate-400 font-bold">/</span> {statistics.total}
            </p>
            <p className="text-[9px] font-bold font-mono uppercase text-slate-500 tracking-wider">
              Accuracy Percentage: {statistics.total > 0 ? Math.round((statistics.correct / statistics.total) * 100) : 0}%
            </p>
            {/* Minimal Progress bar representation with Sharp Design Theme */}
            <div className="mt-4 bg-slate-100 h-2.5 rounded-none overflow-hidden border border-slate-200">
              <div
                className="bg-slate-900 h-full transition-all duration-300"
                style={{ width: `${statistics.total > 0 ? (statistics.correct / statistics.total) * 100 : 0}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Flashcard MCQ practice Pane */}
      <div className="lg:col-span-8">
        {currentQuestion ? (
          <div className="space-y-6">
            <div className="bg-white border-2 border-slate-200 rounded-none p-6 lg:p-8 shadow-sm relative animate-fade-in">
              
              {/* Card Meta Indicator */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-100 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-none bg-slate-100 text-slate-800 border border-slate-250">
                    <Icon name={currentSubjectInfo?.icon || 'BookOpen'} size={11} />
                    {currentSubjectInfo?.name || 'Subject'}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[10px] font-bold font-mono tracking-wider uppercase text-slate-400">{currentQuestion.topic}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-[9px] font-mono font-black uppercase tracking-wider px-2.5 py-0.5 rounded-none border-2 ${
                    currentQuestion.difficulty === 'easy'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : currentQuestion.difficulty === 'medium'
                      ? 'bg-amber-50 text-amber-800 border-amber-300'
                      : 'bg-rose-50 text-rose-800 border-rose-300'
                  }`}>
                    {currentQuestion.difficulty}
                  </span>

                  {/* Bookmark Button */}
                  <button
                    id={`btn-bookmark-question-${currentQuestion.id}`}
                    onClick={() => toggleBookmarkQuestion(currentQuestion.id)}
                    className="p-1 px-2.5 rounded-none hover:bg-slate-55 text-slate-400 hover:text-slate-900 border-2 border-slate-200 font-bold uppercase tracking-wide text-[10px] transition-all flex items-center gap-1 cursor-pointer"
                    title={bookmarkedQuestions.includes(currentQuestion.id) ? "Remove saved flag" : "Bookmark this MCQ"}
                  >
                    <Icon
                      name="Bookmark"
                      size={12}
                      className={bookmarkedQuestions.includes(currentQuestion.id) ? "fill-slate-900 text-slate-900" : ""}
                    />
                    <span>
                      {bookmarkedQuestions.includes(currentQuestion.id) ? 'Saved' : 'Save'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Progress Index Tracker */}
              <div className="text-[10px] font-mono font-bold text-slate-400 tracking-wider uppercase mb-2">
                Card Item: {currentIndex + 1} of {filteredQuestions.length}
              </div>

              {/* Question Text */}
              <h2 className="text-base lg:text-lg font-black text-slate-900 leading-snug mb-6 font-display uppercase tracking-tight">
                {currentQuestion.questionText}
              </h2>

              {/* Options List */}
              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.correctOptionIndex;
                  
                  let optionClass = 'bg-white hover:bg-slate-50 border-slate-200 text-slate-850 hover:border-slate-405 font-semibold';
                  let iconElement = null;

                  if (isAnswered) {
                    if (isCorrect) {
                      optionClass = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-black';
                      iconElement = <Icon name="CheckCircle2" className="text-emerald-700 shrink-0" size={17} />;
                    } else if (isSelected) {
                      optionClass = 'bg-rose-50 border-rose-500 text-rose-950 font-black';
                      iconElement = <Icon name="XCircle" className="text-rose-600 shrink-0" size={17} />;
                    } else {
                      optionClass = 'bg-slate-50/40 opacity-40 border-slate-100 text-slate-600';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      id={`btn-option-${currentQuestion.id}-${idx}`}
                      onClick={() => handleOptionSelect(idx, currentQuestion.correctOptionIndex)}
                      disabled={isAnswered}
                      className={`w-full text-left p-4 rounded-none border-2 transition-all duration-120 flex items-start gap-4 relative ${optionClass} ${
                        !isAnswered ? 'cursor-pointer shadow-3xs' : 'cursor-default'
                      }`}
                    >
                      <span className={`w-6 h-6 shrink-0 flex items-center justify-center rounded-none text-xs font-mono font-extrabold border-2 transition-colors ${
                        isSelected 
                          ? 'bg-slate-900 border-slate-900 text-white' 
                          : isCorrect && isAnswered
                          ? 'bg-emerald-600 border-emerald-650 text-white'
                          : 'bg-slate-100 border-slate-250 text-slate-600'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="text-xs lg:text-sm pt-0.5 leading-snug flex-1 font-semibold">{option}</span>
                      {iconElement}
                    </button>
                  );
                })}
              </div>

              {/* Explanatory section (only visible upon answering) */}
              {isAnswered && (
                <div className="mt-8 pt-6 border-t-2 border-slate-150 space-y-2.5 bg-slate-50 p-5 rounded-none border-l-4 border-slate-900 animate-fade-in/70">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5 font-display">
                    <Icon name="Sparkles" className="text-amber-500 shrink-0" size={14} />
                    Pedagogical Solution Explanation
                  </h4>
                  <p className="text-xs lg:text-sm text-slate-700 font-medium leading-relaxed">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="flex items-center justify-between mt-8 pt-5 border-t-2 border-slate-150">
                <button
                  id="btn-practice-prev"
                  onClick={handlePrev}
                  className="flex items-center gap-1 text-xs font-bold font-mono uppercase tracking-wider text-slate-600 hover:text-slate-900 transition-colors p-2.5 cursor-pointer border border-transparent hover:border-slate-200"
                >
                  <Icon name="ChevronLeft" size={16} />
                  Prev Card
                </button>

                <button
                  id="btn-practice-next"
                  onClick={handleNext}
                  className="flex items-center gap-1.5 text-xs font-black font-mono uppercase tracking-widest bg-slate-900 text-white hover:bg-slate-800 px-5.5 py-3 rounded-none cursor-pointer border-2 border-slate-900"
                >
                  Next Card
                  <Icon name="ChevronRight" size={15} />
                </button>
              </div>

            </div>
          </div>
        ) : (
          <div className="bg-white border-2 border-slate-200 rounded-none text-center py-24 p-6 shadow-sm">
            <Icon name="Search" className="mx-auto text-slate-300 mb-3" size={36} />
            <h3 className="font-extrabold text-slate-900 mb-1 uppercase tracking-wider">No matching study questions</h3>
            <p className="text-slate-550 text-xs max-w-sm mx-auto font-semibold">
              Adjust the subject filter setting or the level of difficulty selection indicators above to see questions.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}

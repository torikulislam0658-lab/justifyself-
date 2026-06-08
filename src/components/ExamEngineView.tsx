import React, { useState, useEffect, useRef } from 'react';
import { QUESTIONS_DATA, SUBJECTS_DATA } from '../data';
import { SubjectId, Question, ExamRecord } from '../types';
import Icon from './Icon';

interface ExamEngineViewProps {
  onSaveExamRecord: (record: ExamRecord) => void;
  historicRecord?: ExamRecord | null;
  onCloseHistoricReview?: () => void;
}

export default function ExamEngineView({ 
  onSaveExamRecord, 
  historicRecord = null, 
  onCloseHistoricReview 
}: ExamEngineViewProps) {
  // CONFIGURATION STATES
  const [selectedSubjects, setSelectedSubjects] = useState<SubjectId[]>(['physics', 'chemistry', 'math']);
  const [questionCount, setQuestionCount] = useState<number>(15);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number>(20); // 0 means no limit

  // RUNTIME STATES
  const [status, setStatus] = useState<'setup' | 'running' | 'review'>('setup');
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({}); // questionId -> optionIndex
  const [flaggedQuestions, setFlaggedQuestions] = useState<string[]>([]); // list of questionIds

  // TIMER STATES
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState<number>(0);
  const [elapsedTimeSeconds, setElapsedTimeSeconds] = useState<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // LAST SCORESTATE
  const [finishedRecord, setFinishedRecord] = useState<ExamRecord | null>(null);
  const [showSubmitWarning, setShowSubmitWarning] = useState<boolean>(false);

  // Synchronize historic records
  useEffect(() => {
    if (historicRecord) {
      setFinishedRecord(historicRecord);
      setStatus('review');
    }
  }, [historicRecord]);

  // Toggle subject selection
  const handleToggleSubject = (subId: SubjectId) => {
    setSelectedSubjects((prev) => {
      if (prev.includes(subId)) {
        if (prev.length === 1) return prev; // Keep at least one
        return prev.filter((id) => id !== subId);
      }
      return [...prev, subId];
    });
  };

  const handleSelectAllSubjects = () => {
    setSelectedSubjects(['physics', 'chemistry', 'math', 'biology', 'agriculture', 'education']);
  };

  // Build the unified random/shuffled exam question array
  const handleInitializeExam = () => {
    // Collect all candidates
    const pool = QUESTIONS_DATA.filter((q) => selectedSubjects.includes(q.subjectId));
    
    if (pool.length === 0) return;

    // Shuffle pool
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    
    // Slice down to requested amount
    const selectedList = shuffled.slice(0, Math.min(questionCount, pool.length));

    setExamQuestions(selectedList);
    setCurrentIdx(0);
    setUserAnswers({});
    setFlaggedQuestions([]);
    setStatus('running');
    
    const totalSeconds = timeLimitMinutes * 60;
    setTimeRemainingSeconds(totalSeconds);
    setElapsedTimeSeconds(0);
    setFinishedRecord(null);
  };

  // Countdown timer clock
  useEffect(() => {
    if (status === 'running') {
      timerRef.current = setInterval(() => {
        setElapsedTimeSeconds((prev) => prev + 1);
        if (timeLimitMinutes > 0) {
          setTimeRemainingSeconds((prev) => {
            if (prev <= 1) {
              if (timerRef.current) clearInterval(timerRef.current);
              handleAutoSubmit();
              return 0;
            }
            return prev - 1;
          });
        }
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [status, timeLimitMinutes]);

  const handleAutoSubmit = () => {
    handleSubmitExam(true);
  };

  // Submit and compile results
  const handleSubmitExam = (force = false) => {
    if (!force && !showSubmitWarning) {
      setShowSubmitWarning(true);
      return;
    }

    if (timerRef.current) clearInterval(timerRef.current);
    setShowSubmitWarning(false);

    // Compile record object
    let correct = 0;
    const reviewedQuestions = examQuestions.map((q) => {
      const userIndex = userAnswers[q.id] !== undefined ? userAnswers[q.id] : -1;
      const isCorrect = userIndex === q.correctOptionIndex;
      if (isCorrect) correct += 1;

      return {
        questionText: q.questionText,
        options: q.options,
        correctOptionIndex: q.correctOptionIndex,
        userOptionIndex: userIndex,
        explanation: q.explanation,
        subjectId: q.subjectId,
        topic: q.topic,
      };
    });

    const percent = Math.round((correct / examQuestions.length) * 100);

    const record: ExamRecord = {
      id: `exm-${Date.now()}`,
      timestamp: new Date().toISOString(),
      subjects: selectedSubjects,
      totalQuestions: examQuestions.length,
      correctAnswers: correct,
      percentage: percent,
      timeSpentSeconds: elapsedTimeSeconds,
      questions: reviewedQuestions,
    };

    setFinishedRecord(record);
    onSaveExamRecord(record);
    setStatus('review');
  };

  // Helper formula to print remaining mm:ss clock
  const getFormattedTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Flag layout toggle
  const toggleFlaggedQuestion = (qId: string) => {
    setFlaggedQuestions((prev) => {
      if (prev.includes(qId)) return prev.filter((id) => id !== qId);
      return [...prev, qId];
    });
  };

  // Active question pointers
  const activeQ = examQuestions[currentIdx];

  return (
    <div id="exam-system-root" className="w-full">
      
      {/* 1. SETUP SCREEN LAYER */}
      {status === 'setup' && (
        <div className="bg-white border-2 border-slate-205 rounded-none p-6 lg:p-8 shadow-sm max-w-3xl mx-auto animate-fade-in">
          
          <div className="text-center max-w-xl mx-auto mb-8">
            <div className="w-12 h-12 bg-slate-50 border-2 border-slate-200 rounded-none flex items-center justify-center mx-auto mb-3.5">
              <Icon name="GraduationCap" className="text-slate-900" size={24} />
            </div>
            <h1 className="text-xl lg:text-3xl font-black text-slate-900 tracking-tight uppercase font-display">
              Separate Exam System
            </h1>
            <p className="text-xs text-slate-500 mt-2.5 leading-relaxed font-semibold">
              Customize subject scopes, select precise MCQ pools, and launch test simulations in standard closed book exam format. Key study guides and answer explanations are locked during test cycles.
            </p>
          </div>

          <div className="space-y-6">
            
            {/* Step 1: Subjects Box Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-105 pb-1">
                <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                  1. Determine Examination Scope
                </label>
                <button
                  onClick={handleSelectAllSubjects}
                  id="btn-select-all-exam-subjects"
                  className="text-[10px] font-mono font-bold text-slate-600 hover:text-slate-900 uppercase tracking-wider cursor-pointer"
                >
                  Select All Subjects
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {SUBJECTS_DATA.map((sub) => {
                  const isSelected = selectedSubjects.includes(sub.id);
                  return (
                    <button
                      key={sub.id}
                      id={`btn-toggle-exam-sub-${sub.id}`}
                      onClick={() => handleToggleSubject(sub.id)}
                      className={`flex items-center gap-2.5 px-3.5 py-3 rounded-none border-2 text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      <Icon name={sub.icon} size={14} className={isSelected ? 'text-white' : 'text-slate-500'} />
                      <span className="text-[11px] font-extrabold uppercase tracking-wide truncate">{sub.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 & 3 Combined parameters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {/* Question count */}
              <div className="space-y-2.5">
                <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block border-b border-slate-105 pb-1">
                  2. Quantity of MCQs
                </label>
                <div className="flex items-center gap-1 bg-slate-50 border-2 border-slate-200 p-1.5 rounded-none">
                  {([5, 10, 15, 20, 30] as const).map((cnt) => (
                    <button
                      key={cnt}
                      id={`btn-exam-count-${cnt}`}
                      onClick={() => setQuestionCount(cnt)}
                      className={`flex-1 py-1.5 px-2 text-center rounded-none text-[10px] font-mono font-extrabold uppercase transition-all cursor-pointer ${
                        questionCount === cnt
                          ? 'bg-white border-2 border-slate-300 text-slate-950 font-black shadow-3xs'
                          : 'text-slate-500 hover:text-slate-900 border-2 border-transparent'
                      }`}
                    >
                      {cnt} Qs
                    </button>
                  ))}
                </div>
              </div>

              {/* Timer Limits */}
              <div className="space-y-2.5">
                <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block border-b border-slate-105 pb-1">
                  3. Session Time Constant
                </label>
                <div className="flex items-center gap-1 bg-slate-50 border-2 border-slate-200 p-1.5 rounded-none">
                  {([0, 5, 15, 20, 30] as const).map((tm) => (
                    <button
                      key={tm}
                      id={`btn-exam-timer-${tm}`}
                      onClick={() => setTimeLimitMinutes(tm)}
                      className={`flex-1 py-1.5 px-2 text-center rounded-none text-[10px] font-mono font-extrabold uppercase transition-all cursor-pointer ${
                        timeLimitMinutes === tm
                          ? 'bg-white border-2 border-slate-300 text-slate-950 font-black shadow-3xs'
                          : 'text-slate-500 hover:text-slate-900 border-2 border-transparent'
                      }`}
                    >
                      {tm === 0 ? 'Limitless' : `${tm} Min`}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Simulated lockdown instructions layout */}
            <div className="bg-slate-50 border-2 border-l-4 border-slate-200 border-l-slate-900 rounded-none p-4 text-[11px] text-slate-650 font-semibold leading-relaxed flex items-start gap-2.5">
              <Icon name="AlertTriangle" className="text-slate-550 shrink-0 mt-0.5" size={14} />
              <div>
                <strong className="uppercase font-extrabold font-mono text-[10px] tracking-wider text-slate-900 block mb-0.5">Simulation Guidelines</strong> 
                <ul className="list-disc pl-4 space-y-1">
                  <li>Formulas and correct answers are strictly locked during runtime.</li>
                  <li>Incomplete or skipped selections count as incorrect scores.</li>
                  <li>The system auto-submits of all current answers when the timer reaches zero.</li>
                </ul>
              </div>
            </div>

            <button
              onClick={handleInitializeExam}
              id="btn-trigger-exam-start"
              className="w-full py-4 px-4 bg-slate-900 hover:bg-slate-850 text-white rounded-none text-xs font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2 border-2 border-slate-900 cursor-pointer"
            >
              <Icon name="Play" size={14} />
              Launch Examination Board
            </button>

          </div>
        </div>
      )}

      {/* 2. ACTIVE TESTING SCREEN LAYER */}
      {status === 'running' && activeQ && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in">
          
          {/* Question grid navigator sidebar */}
          <div className="lg:col-span-4 space-y-5 lg:order-2">
            
            {/* Status Panel */}
            <div className="bg-white border-2 border-slate-200 rounded-none p-5 shadow-sm text-center space-y-4">
              
              {/* Animated Timer Clock */}
              <div>
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  Countdown clock
                </span>
                {timeLimitMinutes > 0 ? (
                  <div className={`text-4xl font-mono font-black tracking-tight ${
                    timeRemainingSeconds < 60
                      ? 'text-rose-600 animate-pulse'
                      : timeRemainingSeconds < 300
                      ? 'text-amber-550'
                      : 'text-slate-900'
                  }`}>
                    {getFormattedTime(timeRemainingSeconds)}
                  </div>
                ) : (
                  <div className="text-3xl font-mono font-black text-emerald-700">
                    {getFormattedTime(elapsedTimeSeconds)}
                    <span className="text-[9px] text-slate-400 block font-mono tracking-wider mt-1 uppercase font-bold">
                      ELAPSED STUDY TIME
                    </span>
                  </div>
                )}
              </div>

              {/* Summary Indicator counts */}
              <div className="grid grid-cols-3 gap-2 py-3 border-y-2 border-slate-100 text-center uppercase font-mono font-extrabold text-[10px]">
                <div>
                  <span className="text-slate-400 block leading-none mb-1">TOTAL</span>
                  <span className="text-sm font-mono font-black text-slate-800">{examQuestions.length}</span>
                </div>
                <div>
                  <span className="text-slate-400 block leading-none mb-1">FILLED</span>
                  <span className="text-sm font-mono font-black text-emerald-700">
                    {Object.keys(userAnswers).length}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block leading-none mb-1">FLAGS</span>
                  <span className="text-sm font-mono font-black text-amber-500">{flaggedQuestions.length}</span>
                </div>
              </div>

              {/* Submit panel */}
              <div className="space-y-2">
                {showSubmitWarning && (
                  <div className="p-3 bg-rose-50 border border-rose-250 rounded-none text-left text-[11px] text-rose-800 font-semibold leading-snug">
                    You have answered {Object.keys(userAnswers).length} out of {examQuestions.length} questions. Are you ready to submit your scorecard?
                  </div>
                )}

                <button
                  onClick={() => handleSubmitExam(false)}
                  id="btn-submit-exam-trigger"
                  className={`w-full py-3 px-4 rounded-none text-[11px] font-black uppercase tracking-wider shadow-3xs transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    showSubmitWarning 
                      ? 'bg-rose-600 hover:bg-rose-700 text-white border-2 border-rose-600' 
                      : 'bg-slate-900 hover:bg-slate-800 text-white border-2 border-slate-900'
                  }`}
                >
                  <Icon name="Award" size={13} />
                  {showSubmitWarning ? 'Confirm and Submit Now' : 'Finalize & Submit Exam'}
                </button>

                {showSubmitWarning && (
                  <button
                    onClick={() => setShowSubmitWarning(false)}
                    id="btn-cancel-submit-warning"
                    className="text-[10px] font-black uppercase font-mono text-slate-500 hover:text-slate-950 block mx-auto cursor-pointer"
                  >
                    Continue Answering
                  </button>
                )}
              </div>

            </div>

            {/* Interactive Question Grid Navigator */}
            <div className="bg-white border-2 border-slate-200 rounded-none p-5 shadow-sm">
              <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5 mb-2.5 uppercase tracking-wider font-display">
                <Icon name="Sliders" className="text-slate-400" size={14} />
                Question Index
              </h4>
              <p className="text-[10px] text-slate-500 mb-4 leading-normal font-medium">
                Click any numbered card to backtrack or skip during dynamic testing.
              </p>
              
              <div className="grid grid-cols-5 gap-2">
                {examQuestions.map((q, idx) => {
                  const isCurrent = currentIdx === idx;
                  const isFilled = userAnswers[q.id] !== undefined;
                  const isFlagged = flaggedQuestions.includes(q.id);

                  let btnClass = 'border-slate-200 text-slate-600 hover:bg-slate-50';
                  if (isCurrent) {
                    btnClass = 'border-2 border-slate-950 bg-slate-100 text-slate-950 font-black';
                  } else if (isFlagged) {
                    btnClass = 'bg-amber-100 border-2 border-amber-300 text-amber-800 font-bold';
                  } else if (isFilled) {
                    btnClass = 'bg-emerald-100 border-2 border-emerald-300 text-emerald-800 font-bold';
                  }

                  return (
                    <button
                      key={q.id}
                      id={`btn-nav-grid-${idx}`}
                      onClick={() => setCurrentIdx(idx)}
                      className={`aspect-square flex flex-col items-center justify-center p-1 rounded-none border-2 text-[11px] font-mono transition-all cursor-pointer ${btnClass}`}
                    >
                      <span className="font-extrabold">{idx + 1}</span>
                      {isFlagged && <div className="w-1.5 h-1.5 bg-amber-500 rounded-none mt-0.5"></div>}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Active Question pane */}
          <div className="lg:col-span-8 lg:order-1 space-y-6">
            <div className="bg-white border-2 border-slate-200 rounded-none p-6 lg:p-8 shadow-sm">
              
              {/* Question Meta Row */}
              <div className="flex items-center justify-between border-b-2 border-slate-100 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-black uppercase tracking-wider bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-none border border-slate-200">
                    Question {currentIdx + 1} of {examQuestions.length}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[10px] font-mono font-black text-slate-500 uppercase tracking-wider">
                    {activeQ.subjectId}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Flag button */}
                  <button
                    id={`btn-flag-question-${activeQ.id}`}
                    onClick={() => toggleFlaggedQuestion(activeQ.id)}
                    className={`p-1.5 px-3 rounded-none text-[9px] font-mono font-black uppercase tracking-wider border-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
                      flaggedQuestions.includes(activeQ.id)
                        ? 'bg-amber-100 border-amber-350 text-amber-800 shadow-3xs'
                        : 'bg-white border-slate-205 hover:bg-slate-50 text-slate-500'
                    }`}
                  >
                    <Icon name="Bookmark" size={11} className={flaggedQuestions.includes(activeQ.id) ? "fill-amber-500 text-amber-500" : ""} />
                    {flaggedQuestions.includes(activeQ.id) ? 'Review Flag active' : 'Flag Question'}
                  </button>
                </div>
              </div>

              {/* Question Text */}
              <h2 className="text-base lg:text-lg font-black text-slate-900 leading-snug mb-6 uppercase tracking-tight font-display">
                {activeQ.questionText}
              </h2>

              {/* Options Selectors */}
              <div className="space-y-3">
                {activeQ.options.map((option, idx) => {
                  const isSelected = userAnswers[activeQ.id] === idx;
                  return (
                    <button
                      key={idx}
                      id={`btn-exam-option-${idx}`}
                      onClick={() => setUserAnswers((prev) => ({ ...prev, [activeQ.id]: idx }))}
                      className={`w-full text-left p-4 rounded-none border-2 transition-all duration-120 flex items-start gap-3.5 cursor-pointer ${
                        isSelected
                          ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <span className={`w-6 h-6 shrink-0 flex items-center justify-center rounded-none text-xs font-mono font-extrabold border-2 transition-colors ${
                        isSelected 
                          ? 'bg-white text-slate-950 border-white font-black' 
                          : 'bg-slate-50 border-slate-250 text-slate-500'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="text-xs lg:text-sm pt-0.5 leading-snug flex-1 font-semibold">{option}</span>
                    </button>
                  );
                })}
              </div>

              {/* Navigation Bar */}
              <div className="flex items-center justify-between mt-8 pt-5 border-t-2 border-slate-100">
                <button
                  id="btn-exam-prev"
                  onClick={() => setCurrentIdx((p) => Math.max(0, p - 1))}
                  disabled={currentIdx === 0}
                  className={`flex items-center gap-1 text-xs font-bold font-mono uppercase tracking-wider p-2.5 transition-colors cursor-pointer border ${
                    currentIdx === 0 ? 'text-slate-200 border-transparent cursor-not-allowed' : 'text-slate-600 hover:text-slate-900 hover:border-slate-200'
                  }`}
                >
                  <Icon name="ChevronLeft" size={16} />
                  Prev card
                </button>

                <button
                  id="btn-exam-next"
                  onClick={() => setCurrentIdx((p) => Math.min(examQuestions.length - 1, p + 1))}
                  disabled={currentIdx === examQuestions.length - 1}
                  className={`flex items-center gap-1.5 text-xs font-extrabold font-mono uppercase tracking-widest px-4.5 py-2.5 rounded-none transition-all cursor-pointer ${
                    currentIdx === examQuestions.length - 1 
                      ? 'text-slate-300 border-2 border-slate-100 cursor-not-allowed bg-slate-50' 
                      : 'bg-slate-100 text-slate-800 hover:bg-slate-200 border-2 border-slate-200 hover:text-slate-950'
                  }`}
                >
                  Next card
                  <Icon name="ChevronRight" size={15} />
                </button>
              </div>

            </div>
          </div>

        </div>
      )}

      {/* 3. POST-EXAM DETAILED REVIEW SCREEN */}
      {status === 'review' && finishedRecord && (
        <div id="exam-review-panel" className="space-y-6 max-w-4xl mx-auto animate-fade-in">
          
          {/* Main Visual Grade Block card */}
          <div className="bg-white border-2 border-slate-200 rounded-none p-6 lg:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b-2 border-slate-100">
              
              <div className="space-y-2 text-center md:text-left">
                <h2 className="text-xl lg:text-2xl font-black text-slate-900 tracking-tight flex items-center justify-center md:justify-start gap-2 uppercase font-display">
                  <Icon name="Award" className="text-emerald-700" size={24} />
                  Official Exam Scorecard
                </h2>
                <p className="text-[11px] text-slate-500 font-mono tracking-wider font-extrabold uppercase">
                  Submitted: {new Date(finishedRecord.timestamp).toLocaleDateString()} @ {new Date(finishedRecord.timestamp).toLocaleTimeString()}
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-3">
                  <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-800 px-3 py-1 rounded-none border border-slate-200 uppercase tracking-wider">
                    Time Elapsed: {getFormattedTime(finishedRecord.timeSpentSeconds)}
                  </span>
                  <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-800 px-3 py-1 rounded-none border border-slate-200 uppercase tracking-wider">
                    Total scope: {finishedRecord.totalQuestions} Questions
                  </span>
                </div>
              </div>

              {/* Graphic grading ring indicator built with standard premium native SVG representation */}
              <div className="flex items-center gap-5">
                <div className="text-center">
                  <span className={`text-[10px] font-mono font-black uppercase tracking-wider px-3.5 py-1.5 rounded-none border-2 ${
                    finishedRecord.percentage >= 60 
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300' 
                      : 'bg-rose-50 text-rose-800 border-rose-300'
                  }`}>
                    {finishedRecord.percentage >= 60 ? 'PASSING MARK' : 'PRACTICE REQUIRED'}
                  </span>
                  <p className="text-slate-400 text-[9px] font-mono font-bold uppercase mt-2">Passing standard is set to 60%</p>
                </div>

                <div className="relative w-24 h-24 shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="48" cy="48" r="40" className="stroke-slate-100" strokeWidth="8" fill="transparent" />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      className={finishedRecord.percentage >= 60 ? 'stroke-emerald-600' : 'stroke-rose-600'}
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 - (251.2 * finishedRecord.percentage) / 100}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-lg font-mono font-black text-slate-900">{finishedRecord.percentage}%</span>
                    <span className="text-[9px] text-slate-400 font-bold font-mono">{finishedRecord.correctAnswers}/{finishedRecord.totalQuestions}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Subject Breakdown Matrices */}
            <div className="mt-6 border-b border-slate-100 pb-5">
              <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-4">Subject-by-Subject Competence</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {finishedRecord.subjects.map((subId) => {
                  const sInfo = SUBJECTS_DATA.find((s) => s.id === subId);
                  const subQuestions = finishedRecord.questions.filter((q) => q.subjectId === subId);
                  const subCorrect = subQuestions.filter((q) => q.userOptionIndex === q.correctOptionIndex).length;
                  const ratio = subQuestions.length > 0 ? Math.round((subCorrect / subQuestions.length) * 100) : 0;

                  return (
                    <div key={subId} className="bg-slate-50 border-2 border-slate-200 rounded-none p-3.5 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-slate-900 uppercase flex items-center gap-1.5">
                          <Icon name={sInfo?.icon || 'BookOpen'} size={13} className="text-slate-500" />
                          {sInfo?.name || subId}
                        </span>
                        <span className="text-[10px] font-mono font-bold">
                          {subCorrect}/{subQuestions.length} ({ratio}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 h-2 rounded-none overflow-hidden border border-slate-300">
                        <div
                          className={`h-full ${
                            ratio >= 60 ? 'bg-emerald-600' : ratio >= 40 ? 'bg-amber-500' : 'bg-rose-600'
                          }`}
                          style={{ width: `${ratio}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dashboard Navigation Row */}
            <div className="flex items-center justify-end gap-3 mt-5">
              <button
                onClick={() => {
                  if (onCloseHistoricReview) {
                    onCloseHistoricReview();
                  } else {
                    setStatus('setup');
                  }
                }}
                id="btn-return-setup"
                className="px-4.5 py-2.5 rounded-none text-xs font-extrabold uppercase tracking-wider text-slate-700 hover:text-slate-950 hover:bg-slate-50 transition-colors border-2 border-slate-200 cursor-pointer bg-white"
              >
                {historicRecord ? 'Close Archived Report' : 'Return to Exam Desk'}
              </button>
              {!historicRecord && (
                <button
                  onClick={handleInitializeExam}
                  id="btn-retake-exam"
                  className="px-4.5 py-2.5 rounded-none text-xs font-black uppercase tracking-wider bg-slate-900 hover:bg-slate-850 text-white shadow-3xs transition-colors cursor-pointer border-2 border-slate-900"
                >
                  Retake Configuration
                </button>
              )}
            </div>

          </div>

          {/* Complete Checklist Answer Review Sheet */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest pl-1">
              In-Depth Analytical Answer Review & Breakdown
            </h3>

            {finishedRecord.questions.map((q, qIdx) => {
              const isCorrect = q.userOptionIndex === q.correctOptionIndex;
              return (
                <div
                  key={qIdx}
                  className={`bg-white border-2 rounded-none p-5 lg:p-6 shadow-3xs border-l-4 ${
                    isCorrect ? 'border-l-emerald-600 border-slate-200' : 'border-l-rose-600 border-slate-205'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5 pb-2 border-b border-slate-100 mb-3 text-[9px] font-mono font-bold text-slate-400">
                    <span>Card Item {qIdx + 1} of {finishedRecord.totalQuestions} • {q.subjectId.toUpperCase()}</span>
                    <span className={`uppercase font-black tracking-widest ${isCorrect ? 'text-emerald-705' : 'text-rose-705'}`}>
                      {isCorrect ? 'Correct Pass' : q.userOptionIndex === -1 ? 'Skipped Miss' : 'Incorrect Miss'}
                    </span>
                  </div>

                  <p className="text-xs lg:text-sm font-black text-slate-900 mb-4">{q.questionText}</p>

                  {/* Options output */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isChosen = q.userOptionIndex === oIdx;
                      const isAns = q.correctOptionIndex === oIdx;
                      let badge = 'border-slate-200 text-slate-700 bg-white';
                      if (isAns) {
                        badge = 'border-emerald-555 bg-emerald-50 text-emerald-950 font-black';
                      } else if (isChosen) {
                        badge = 'border-rose-350 bg-rose-50 text-rose-950 font-black';
                      }

                      return (
                        <div key={oIdx} className={`p-3 rounded-none border-2 text-xs flex items-center justify-between ${badge}`}>
                          <span className="leading-snug font-semibold">{opt}</span>
                          {isAns && <Icon name="CheckCircle2" className="text-emerald-700 shrink-0" size={14} />}
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanations text block */}
                  <div className="mt-4 pt-3.5 border-t-2 border-slate-100 space-y-1.5 bg-slate-50 p-4 border-l-2 border-slate-900">
                    <span className="text-[9px] font-mono font-black uppercase tracking-widest text-slate-400 block flex items-center gap-1.5">
                      <Icon name="Sparkles" className="text-amber-500" size={13} />
                      Academic Explanation & Core Mechanics
                    </span>
                    <p className="text-xs text-slate-700 leading-relaxed font-semibold">{q.explanation}</p>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      )}

    </div>
  );
}

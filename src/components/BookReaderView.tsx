import React, { useState, useEffect } from 'react';
import { SUBJECTS_DATA } from '../data';
import { SubjectId, Chapter } from '../types';
import Icon from './Icon';

interface BookReaderViewProps {
  completedChapters: string[];
  toggleChapterComplete: (chapterId: string) => void;
  onStartPractice: (subjectId: SubjectId) => void;
}

export default function BookReaderView({
  completedChapters,
  toggleChapterComplete,
  onStartPractice,
}: BookReaderViewProps) {
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId>('physics');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('phy-ch1');
  const [personalNotes, setPersonalNotes] = useState<string>('');

  // Load selected subject
  const currentSubject = SUBJECTS_DATA.find((s) => s.id === selectedSubjectId) || SUBJECTS_DATA[0];
  
  // Update automatically when subject changes to avoid broken chapter selections
  useEffect(() => {
    if (currentSubject && !currentSubject.chapters.some((c) => c.id === selectedChapterId)) {
      setSelectedChapterId(currentSubject.chapters[0]?.id || '');
    }
  }, [selectedSubjectId, currentSubject, selectedChapterId]);

  // Load personal notes for the current active chapter from localStorage
  useEffect(() => {
    const noteKey = `notes_${selectedSubjectId}_${selectedChapterId}`;
    const savedNotes = localStorage.getItem(noteKey) || '';
    setPersonalNotes(savedNotes);
  }, [selectedSubjectId, selectedChapterId]);

  const handleSaveNotes = (text: string) => {
    setPersonalNotes(text);
    const noteKey = `notes_${selectedSubjectId}_${selectedChapterId}`;
    if (text.trim() === '') {
      localStorage.removeItem(noteKey);
    } else {
      localStorage.setItem(noteKey, text);
    }
  };

  const activeChapter = currentSubject.chapters.find((c) => c.id === selectedChapterId) || currentSubject.chapters[0];

  return (
    <div id="book-reader-root" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      
      {/* Subject Tabs Top Header */}
      <div className="lg:col-span-12 bg-white border-2 border-slate-200 rounded-none p-5 shadow-sm">
        <h2 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-3">Select Program Book</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {SUBJECTS_DATA.map((subject) => {
            const isSelected = selectedSubjectId === subject.id;
            
            const tabHighlights: Record<SubjectId, string> = {
              physics: 'border-l-blue-600',
              chemistry: 'border-l-emerald-600',
              math: 'border-l-indigo-600',
              biology: 'border-l-red-600',
              agriculture: 'border-l-amber-600',
              education: 'border-l-purple-600',
            };

            return (
              <button
                key={subject.id}
                id={`btn-subject-tab-${subject.id}`}
                onClick={() => setSelectedSubjectId(subject.id)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-none border-2 border-l-4 ${tabHighlights[subject.id]} transition-all duration-155 text-left cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                    : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className={`p-1.5 rounded-none shrink-0 ${isSelected ? 'bg-white/10 text-white' : 'bg-slate-100 text-slate-700'}`}>
                  <Icon name={subject.icon} size={14} />
                </div>
                <div className="truncate">
                  <div className="text-[11px] font-black leading-tight uppercase truncate">{subject.name}</div>
                  <div className="text-[9px] opacity-60 leading-none font-mono font-bold lowercase">{subject.chapters.length} chapters</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chapters Outline Sidebar */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white border-2 border-slate-200 rounded-none p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4 border-b-2 border-slate-100 pb-3">
            <h3 className="font-extrabold text-slate-900 text-xs flex items-center gap-1.5 uppercase tracking-wide font-display">
              <Icon name="BookOpen" className="text-slate-500" size={15} />
              Chapters Directory
            </h3>
            <span className="text-[9px] font-bold font-mono bg-slate-100 text-slate-800 px-2.5 py-0.5 rounded-none border border-slate-200 uppercase tracking-wider">
              {currentSubject.name}
            </span>
          </div>

          <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
            {currentSubject.chapters.map((chapter) => {
              const isSelected = selectedChapterId === chapter.id;
              const isRead = completedChapters.includes(chapter.id);
              return (
                <button
                  key={chapter.id}
                  id={`btn-chapter-outline-${chapter.id}`}
                  onClick={() => setSelectedChapterId(chapter.id)}
                  className={`w-full text-left p-3.5 rounded-none border-2 transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-slate-50 border-slate-900 shadow-3xs border-l-4 border-l-slate-800'
                      : 'bg-white hover:bg-slate-50/50 border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <h4 className="text-xs font-extrabold text-slate-900 leading-snug uppercase tracking-tight font-display">
                        {chapter.title}
                      </h4>
                      <p className="text-[10px] text-slate-550 line-clamp-1 leading-normal font-semibold">
                        {chapter.summary}
                      </p>
                    </div>
                    {isRead ? (
                      <span className="text-emerald-700 shrink-0 mt-0.5" title="Completed">
                        <Icon name="CheckCircle2" size={16} />
                      </span>
                    ) : (
                      <span className="text-slate-300 shrink-0 mt-0.5" title="Unread">
                        <Icon name="Circle" size={16} />
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-3 text-[9px] text-slate-400 font-mono font-bold uppercase tracking-wider">
                    <span className="flex items-center gap-1">
                      <Icon name="Clock" size={10} />
                      {chapter.readingTime} min study load
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            id={`btn-subject-practice-${selectedSubjectId}`}
            onClick={() => onStartPractice(selectedSubjectId)}
            className="w-full mt-5 flex items-center justify-center gap-2 px-4 py-3 bg-slate-900 hover:bg-slate-850 text-white rounded-none text-[11px] font-black uppercase tracking-wider cursor-pointer border-2 border-slate-900 transition-colors"
          >
            <Icon name="Zap" size={13} />
            Practice MCQs for {currentSubject.name}
          </button>
        </div>

        {/* Dynamic Formula Sheet widget */}
        {currentSubject.commonFormulas && currentSubject.commonFormulas.length > 0 && (
          <div className="bg-white border-2 border-slate-200 rounded-none p-5 shadow-sm">
            <h4 className="text-xs font-black text-slate-900 flex items-center gap-2 mb-3 uppercase tracking-wider border-b border-slate-100 pb-2">
              <Icon name="Binary" className="text-slate-500" size={15} />
              Quick Formula Cheat Sheet
            </h4>
            <div className="space-y-3">
              {currentSubject.commonFormulas.map((f, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200 p-3 rounded-none">
                  <div className="flex items-center justify-between gap-1.5 mb-1">
                    <span className="text-[10px] font-black uppercase text-slate-800 tracking-wide">{f.name}</span>
                  </div>
                  <pre className="text-xs font-mono bg-white py-1.5 px-2.5 rounded-none text-slate-900 overflow-x-auto my-1.5 border border-slate-200 text-center select-all font-semibold">
                    {f.formula}
                  </pre>
                  <p className="text-[10px] text-slate-550 leading-relaxed font-semibold">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Textbook-style Study Book Pane */}
      <div className="lg:col-span-8 space-y-6">
        {activeChapter ? (
          <div className="bg-white border-2 border-slate-200 rounded-none p-6 lg:p-8 shadow-sm">
            
            {/* Header Area */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-150 pb-5 mb-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-none bg-slate-100 text-slate-800 border border-slate-250`}>
                    <Icon name={currentSubject.icon} size={11} />
                    {currentSubject.name}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider flex items-center gap-1">
                    <Icon name="Clock" size={12} />
                    Estimate: {activeChapter.readingTime} mins
                  </span>
                </div>
                <h1 className="text-xl lg:text-3xl font-black text-slate-900 tracking-tight uppercase leading-tight font-display">
                  {activeChapter.title}
                </h1>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  id={`btn-toggle-read-${activeChapter.id}`}
                  onClick={() => toggleChapterComplete(activeChapter.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-none text-xs font-extrabold uppercase tracking-wide border-2 transition-all cursor-pointer ${
                    completedChapters.includes(activeChapter.id)
                      ? 'bg-emerald-100 hover:bg-emerald-200 border-emerald-300 text-emerald-850 font-black'
                      : 'bg-white hover:bg-slate-50 border-slate-900 text-slate-800 font-black'
                  }`}
                >
                  <Icon name="CheckCircle2" size={14} />
                  {completedChapters.includes(activeChapter.id) ? 'Read Completed' : 'Mark as Read'}
                </button>
              </div>
            </div>

            {/* Quote Summary container */}
            <div className="p-4 bg-slate-50 rounded-none border-l-4 border-slate-800 mb-6 font-sans italic text-xs text-slate-650 leading-relaxed">
              &ldquo;{activeChapter.summary}&rdquo;
            </div>

            {/* Chapter Body Section */}
            <div className="space-y-6 text-slate-800 leading-relaxed font-sans text-sm">
              {activeChapter.content.map((sec, secIdx) => (
                <div key={secIdx} className="space-y-3.5">
                  <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5 border-b-2 border-slate-100 pb-1.5 mt-5 uppercase tracking-wide">
                    {sec.sectionTitle}
                  </h3>
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-slate-650 leading-relaxed font-medium">
                      {p}
                    </p>
                  ))}

                  {/* Render inline formulas beautifully */}
                  {sec.formulas && sec.formulas.length > 0 && (
                    <div className="my-4 bg-slate-50 border-2 border-slate-200 p-4 rounded-none grid grid-cols-1 gap-2">
                      <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-slate-400">Section Reference Formulas</span>
                      {sec.formulas.map((form, fIdx) => (
                        <div key={fIdx} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-150 last:border-0 last:pb-0">
                          <code className="font-mono bg-white border border-slate-250 px-2 py-1 text-slate-950 font-bold select-all rounded-none">{form}</code>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Render descriptive diagram widgets to represent things visually */}
                  {sec.diagramMarkup === 'PHY_NEWTON_ACTION_REACTION' && (
                    <div className="my-5 bg-[#0F172A] text-white rounded-none p-5 border-2 border-slate-805 relative overflow-hidden">
                      <div className="absolute top-2 right-2 text-[9px] font-mono text-slate-500">interactive vector mechanics</div>
                      <h5 className="text-[11px] font-mono font-bold mb-3 uppercase tracking-wider text-teal-400">Action-Reaction Simulator</h5>
                      <div className="flex flex-col items-center py-4 space-y-6">
                        <div className="flex items-center justify-between w-full max-w-sm relative">
                          <div className="flex flex-col items-center bg-teal-500/15 border border-teal-500/40 p-3 rounded-none w-28 text-center text-[10px] text-teal-200 font-mono">
                            <strong>Sphere A</strong>
                            <span>Force F_AB</span>
                          </div>
                          
                          {/* Force Arrows */}
                          <div className="flex-1 flex justify-center items-center relative h-6">
                            <span className="w-1/2 h-0.5 bg-teal-400 relative">
                              <span className="absolute right-0 -top-1 border-y-4 border-l-8 border-y-transparent border-l-teal-400"></span>
                            </span>
                            <span className="w-1/2 h-0.5 bg-rose-400 relative">
                              <span className="absolute left-0 -top-1 border-y-4 border-r-8 border-y-transparent border-r-rose-400"></span>
                            </span>
                          </div>

                          <div className="flex flex-col items-center bg-rose-500/15 border border-rose-500/40 p-3 rounded-none w-28 text-center text-[10px] text-rose-200 font-mono">
                            <strong>Sphere B</strong>
                            <span>Force F_BA</span>
                          </div>
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono text-center">
                          Magnitude: |F_AB| (12N, to the right) = |F_BA| (12N, to the left) 
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Render descriptive diagram widgets to represent things visually */}
                  {sec.diagramMarkup === 'BIO_PUNNETT_SQUARE' && (
                    <div className="my-5 bg-white border-2 border-slate-200 rounded-none p-5 relative">
                      <div className="absolute top-2 right-2 text-[9px] font-mono text-slate-400">punnett square simulator</div>
                      <h5 className="text-[11px] font-bold mb-3 uppercase tracking-wider text-rose-600">F1 Monohybrid Cross (T_Tall x t_Short)</h5>
                      <div className="flex justify-center my-4 overflow-x-auto">
                        <table className="border-collapse text-xs font-mono border-2 border-slate-200">
                          <thead>
                            <tr className="bg-slate-50">
                              <th className="p-2 border-2 border-slate-200 w-16 bg-slate-100 font-bold uppercase text-[10px]">Gamete</th>
                              <th className="p-2 border-2 border-slate-200 w-24 bg-rose-50 font-bold text-rose-800 uppercase tracking-tight">T (Tall) [0.5]</th>
                              <th className="p-2 border-2 border-slate-200 w-24 bg-rose-50 font-bold text-rose-800 uppercase tracking-tight">t (Short) [0.5]</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <th className="p-2 border-2 border-slate-200 bg-emerald-50 font-bold text-emerald-800 uppercase tracking-tight">T [0.5]</th>
                              <td className="p-3 border-2 border-slate-200 text-center bg-white">
                                <div className="font-extrabold text-slate-900 text-sm">TT</div>
                                <div className="text-[9px] text-slate-500 uppercase font-bold">Tall (Homozygous) [0.25]</div>
                              </td>
                              <td className="p-3 border-2 border-slate-200 text-center bg-white">
                                <div className="font-extrabold text-slate-900 text-sm">Tt</div>
                                <div className="text-[9px] text-slate-500 uppercase font-bold">Tall (Heterozygous) [0.25]</div>
                              </td>
                            </tr>
                            <tr>
                              <th className="p-2 border-2 border-slate-200 bg-emerald-50 font-bold text-emerald-800 uppercase tracking-tight">t [0.5]</th>
                              <td className="p-3 border-2 border-slate-200 text-center bg-white">
                                <div className="font-extrabold text-slate-905 text-sm">Tt</div>
                                <div className="text-[9px] text-slate-500 uppercase font-bold">Tall (Heterozygous) [0.25]</div>
                              </td>
                              <td className="p-3 border-2 border-slate-200 text-center bg-white">
                                <div className="font-extrabold text-slate-905 text-sm">tt</div>
                                <div className="text-[9px] text-slate-500 uppercase font-bold">Short (Homozygous) [0.25]</div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="text-[10px] text-slate-550 text-center font-semibold">
                        Genotypic Ratio: 1 TT : 2 Tt : 1 tt (1:2:1). Phenotypic Ratio: 3 Tall : 1 Short (3:1).
                      </div>
                    </div>
                  )}

                </div>
              ))}
            </div>

            {/* Offline personal study notes section */}
            <div className="mt-8 pt-6 border-t-2 border-slate-150">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Icon name="FileText" className="text-slate-500" size={14} />
                Offline Personal Study Notes
              </h4>
              <p className="text-[11px] text-slate-500 mb-2.5 leading-snug font-medium">
                Your notes are securely and completely saved to browser offline memory as you type.
              </p>
              <textarea
                value={personalNotes}
                id={`textarea-study-notes-${selectedSubjectId}-${selectedChapterId}`}
                onChange={(e) => handleSaveNotes(e.target.value)}
                placeholder="Type complex notes, definitions, or equations here to assist your offline studies..."
                rows={4}
                className="w-full text-xs font-mono text-slate-800 p-4 border-2 border-slate-200 bg-slate-50 rounded-none focus:outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white focus:border-slate-900 transition-all placeholder:text-slate-400 resize-y font-semibold"
              />
            </div>
            
          </div>
        ) : (
          <div className="bg-white border-2 border-slate-200 text-center py-16 p-6 rounded-none">
            <Icon name="BookOpen" className="mx-auto text-slate-300 mb-3" size={32} />
            <p className="text-slate-500 text-sm font-bold uppercase tracking-tight">Please select a chapter of study from the directory block.</p>
          </div>
        )}
      </div>

    </div>
  );
}

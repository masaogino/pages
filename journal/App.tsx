
import React, { useState, useEffect, useMemo } from 'react';
import { Layout } from './components/Layout';
import { ReflectionForm } from './components/ReflectionForm';
import { HistoryItem } from './components/HistoryItem';
import { ProgressGrid } from './components/ProgressGrid';
import { PROMPTS_S1, PROMPTS_S2 } from './constants';
import { ReflectionEntry } from './types';
import { getEncouragingFeedback } from './services/gemini';

const START_DATE_S1 = new Date(2026, 1, 16); // February 16, 2026
const START_DATE_S2 = new Date(2026, 3, 27); // April 27, 2026

const App: React.FC = () => {
  const [history, setHistory] = useState<ReflectionEntry[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompletedToday, setIsCompletedToday] = useState(false);
  const [view, setView] = useState<'today' | 'history'>('today');
  const [semester, setSemester] = useState<1 | 2>(1);

  useEffect(() => {
    // Migration: checking both old and new keys to ensure users don't lose data
    const saved = localStorage.getItem('wellbeing_journal_history') || localStorage.getItem('komorebi_history');
    if (saved) {
      const parsed = JSON.parse(saved);
      setHistory(parsed);
      
      const todayStr = new Date().toLocaleDateString('ja-JP');
      const completedToday = parsed.some((entry: ReflectionEntry) => entry.date === todayStr);
      setIsCompletedToday(completedToday);
    }
    
    const savedSemester = localStorage.getItem('wellbeing_journal_current_semester') || localStorage.getItem('komorebi_current_semester');
    if (savedSemester) {
      setSemester(parseInt(savedSemester) as 1 | 2);
    }
  }, []);

  const prompts = semester === 1 ? PROMPTS_S1 : PROMPTS_S2;
  const currentSemesterStartDate = semester === 1 ? START_DATE_S1 : START_DATE_S2;

  const currentPrompt = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(currentSemesterStartDate);
    start.setHours(0, 0, 0, 0);
    
    const diffTime = today.getTime() - start.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    // Cycle through 15 days
    const index = diffDays < 0 ? 0 : diffDays % 15;
    return prompts[index];
  }, [prompts, currentSemesterStartDate]);

  const completedPromptIds = useMemo(() => {
    return new Set(history.map(entry => entry.promptId));
  }, [history]);

  const handleSubmit = async (inputs: string[], fullText: string) => {
    setIsSubmitting(true);
    
    const feedback = await getEncouragingFeedback(fullText);
    
    const newEntry: ReflectionEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('ja-JP'),
      promptId: currentPrompt.id,
      inputs,
      feedback,
      timestamp: Date.now(),
    };

    const updatedHistory = [newEntry, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('wellbeing_journal_history', JSON.stringify(updatedHistory));
    
    setIsSubmitting(false);
    setIsCompletedToday(true);
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(history, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `Wellbeing_Journal_Backup_${new Date().toISOString().split('T')[0]}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const toggleSemester = (s: 1 | 2) => {
    setSemester(s);
    localStorage.setItem('wellbeing_journal_current_semester', s.toString());
  };

  const todayEntry = useMemo(() => {
    const todayStr = new Date().toLocaleDateString('ja-JP');
    return history.find(e => e.date === todayStr);
  }, [history]);

  // Filter history items by current semester prompts
  const semesterPromptsIds = prompts.map(p => p.id);
  const semesterHistory = history.filter(entry => semesterPromptsIds.includes(entry.promptId));

  return (
    <Layout>
      <div className="space-y-6">
        {/* Semester Selector */}
        <div className="flex justify-center p-1 bg-slate-100 rounded-xl w-fit mx-auto border border-slate-200">
          <button
            onClick={() => toggleSemester(1)}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              semester === 1 ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            第1学期 (2/16~)
          </button>
          <button
            onClick={() => toggleSemester(2)}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              semester === 2 ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            第2学期 (4/27~)
          </button>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center mb-8 bg-white/50 backdrop-blur-sm p-1 rounded-full border border-slate-200 w-fit mx-auto">
          <button
            onClick={() => setView('today')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              view === 'today' ? 'bg-orange-400 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            今日の練習
          </button>
          <button
            onClick={() => setView('history')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              view === 'history' ? 'bg-orange-400 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            これまでの記録
          </button>
        </div>

        {view === 'today' ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <ProgressGrid 
              completedPromptIds={completedPromptIds} 
              currentPromptId={currentPrompt.id}
              startDate={currentSemesterStartDate}
              semesterPrompts={prompts}
            />

            {!isCompletedToday ? (
              <ReflectionForm
                prompt={currentPrompt}
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
              />
            ) : (
              <div className="space-y-6">
                <div className="text-center p-8 bg-white/70 rounded-2xl border border-green-100 shadow-sm">
                  <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <h3 className="text-xl serif font-bold text-slate-800">今日の振り返りが完了しました！</h3>
                  <p className="text-slate-500 text-sm mt-2">また明日、新しい質問でお会いしましょう。</p>
                </div>
                {todayEntry && <HistoryItem entry={todayEntry} />}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg serif text-slate-700 font-bold">第{semester}学期の履歴</h2>
              {history.length > 0 && (
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 text-xs font-medium text-orange-600 hover:text-orange-700 bg-orange-50 px-3 py-2 rounded-lg transition-colors border border-orange-100"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  バックアップ保存 (JSON)
                </button>
              )}
            </div>
            <ProgressGrid 
              completedPromptIds={completedPromptIds} 
              currentPromptId={currentPrompt.id}
              startDate={currentSemesterStartDate}
              semesterPrompts={prompts}
            />
            {semesterHistory.length === 0 ? (
              <div className="text-center py-16 text-slate-400 bg-white/50 rounded-2xl border border-dashed border-slate-200">
                この学期の記録はまだありません。
              </div>
            ) : (
              semesterHistory.map(entry => (
                <HistoryItem key={entry.id} entry={entry} />
              ))
            )}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default App;

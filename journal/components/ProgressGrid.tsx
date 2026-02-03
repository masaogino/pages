
import React from 'react';

interface ProgressGridProps {
  completedPromptIds: Set<number>;
  currentPromptId: number;
  startDate: Date;
  semesterPrompts: { id: number }[];
}

export const ProgressGrid: React.FC<ProgressGridProps> = ({ completedPromptIds, currentPromptId, startDate, semesterPrompts }) => {
  const getDateForDay = (dayIndex: number) => {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + dayIndex);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  };

  return (
    <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 border border-slate-200 mb-8">
      <div className="flex justify-between items-end mb-4">
        <h3 className="text-sm font-bold text-slate-600 serif">15日のきろく</h3>
        <span className="text-xs text-slate-400 font-medium">
          完了: {semesterPrompts.filter(p => completedPromptIds.has(p.id)).length} / 15
        </span>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {semesterPrompts.map((prompt, i) => {
          const id = prompt.id;
          const isCompleted = completedPromptIds.has(id);
          const isCurrent = id === currentPromptId;
          const dateStr = getDateForDay(i);

          return (
            <div
              key={id}
              className={`
                relative flex flex-col items-center justify-center w-full aspect-square rounded-lg transition-all duration-500
                ${isCompleted 
                  ? 'bg-orange-400 text-white shadow-sm' 
                  : 'bg-white text-slate-400 border border-slate-100'}
                ${isCurrent && !isCompleted ? 'ring-2 ring-orange-200 ring-offset-2 border-orange-300' : ''}
              `}
              title={`Day ${i + 1}: ${dateStr}`}
            >
              <span className={`text-[10px] leading-none mb-1 ${isCompleted ? 'text-orange-100' : 'text-slate-300'}`}>
                {dateStr}
              </span>
              <div className="flex items-center justify-center">
                {isCompleted ? (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <span className="text-xs font-bold">{i + 1}</span>
                )}
              </div>
              
              {isCurrent && (
                <span className="absolute -top-1 -right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

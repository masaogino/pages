
import React, { useState, useEffect } from 'react';
import { PromptPattern } from '../types';

interface ReflectionFormProps {
  prompt: PromptPattern;
  onSubmit: (inputs: string[], fullText: string) => void;
  isSubmitting: boolean;
}

export const ReflectionForm: React.FC<ReflectionFormProps> = ({ prompt, onSubmit, isSubmitting }) => {
  // Dynamically initialize inputs based on prompt parts
  const [inputs, setInputs] = useState<string[]>([]);

  useEffect(() => {
    setInputs(new Array(prompt.parts.length - 1).fill(''));
  }, [prompt]);

  const handleInputChange = (index: number, value: string) => {
    const newInputs = [...inputs];
    newInputs[index] = value;
    setInputs(newInputs);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputs.some(input => !input.trim())) return;

    // Construct full text
    const fullText = prompt.parts.reduce((acc, part, i) => {
      return acc + part + (inputs[i] || "");
    }, "");

    onSubmit(inputs, fullText);
  };

  const isComplete = inputs.length > 0 && inputs.every(input => input.trim().length > 0);

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6 sm:p-10">
      <div className="flex flex-col gap-6">
        <h2 className="text-xl serif text-slate-700 leading-relaxed text-center sm:text-left">
          今日のしつもん
        </h2>
        
        <div className="text-lg leading-loose space-y-4">
          <div className="flex flex-wrap items-center gap-y-3">
            <span className="text-slate-600">{prompt.parts[0]}</span>
            <input
              type="text"
              className="mx-2 px-3 py-1 border-b-2 border-orange-200 focus:border-orange-400 outline-none bg-transparent w-full sm:w-auto min-w-[200px] transition-colors text-slate-800 font-medium"
              placeholder="ここを入力"
              value={inputs[0] || ''}
              onChange={(e) => handleInputChange(0, e.target.value)}
              disabled={isSubmitting}
              autoFocus
            />
            <span className="text-slate-600">{prompt.parts[1]}</span>
          </div>
          
          {prompt.parts.length > 2 && (
            <div className="flex flex-wrap items-center gap-y-3">
              {/* This handles prompts with more than one blank if added in future */}
              {prompt.parts.slice(2).map((part, i) => (
                <React.Fragment key={i}>
                  <input
                    type="text"
                    className="mx-2 px-3 py-1 border-b-2 border-orange-200 focus:border-orange-400 outline-none bg-transparent w-full sm:w-auto min-w-[200px] transition-colors text-slate-800"
                    value={inputs[i + 1] || ''}
                    onChange={(e) => handleInputChange(i + 1, e.target.value)}
                    disabled={isSubmitting}
                  />
                  <span className="text-slate-600">{part}</span>
                </React.Fragment>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={!isComplete || isSubmitting}
          className={`mt-6 w-full py-4 rounded-xl font-medium transition-all duration-300 transform active:scale-95 ${
            isComplete && !isSubmitting
              ? 'bg-orange-400 text-white shadow-md hover:bg-orange-500'
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              AIからの返信を待っています...
            </span>
          ) : '振り返りを完了する'}
        </button>
      </div>
    </form>
  );
};

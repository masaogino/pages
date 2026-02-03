
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-start py-8 px-4 sm:px-6 lg:px-8">
      <header className="mb-8 text-center">
        <h1 className="text-3xl sm:text-4xl serif font-bold text-slate-800 tracking-wider">
          ウェルビーイング・ジャーナル
        </h1>
        <p className="mt-2 text-slate-500 text-sm font-light">
          Well-being Journal - Daily Japanese Practice
        </p>
      </header>
      
      <div className="w-full max-w-2xl mb-8 space-y-4">
        {/* Student Guide Section */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-orange-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.25c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
            コースワークの進め方
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[13px] leading-snug">
            <div className="flex flex-col gap-1">
              <span className="font-bold text-orange-500">1. 毎日の練習</span>
              <p className="text-slate-500">その日の質問に日本語で答えましょう。15日間で1サイクルです。</p>
            </div>
            <div className="flex flex-col gap-1 border-t sm:border-t-0 sm:border-l border-slate-100 pt-3 sm:pt-0 sm:pl-4">
              <span className="font-bold text-orange-500">2. データの保存</span>
              <p className="text-slate-500">記録はこのブラウザに保存されます。必ず同じ端末・ブラウザを使いましょう。</p>
            </div>
            <div className="flex flex-col gap-1 border-t sm:border-t-0 sm:border-l border-slate-100 pt-3 sm:pt-0 sm:pl-4">
              <span className="font-bold text-orange-500">3. 課題の提出</span>
              <p className="text-slate-500">質問と回答、そしてAIのフィードバックを指定のワークブックに丁寧に書き写し、提出期限に提出してください。</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 flex items-start gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-500 mt-0.5 shrink-0">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
          </svg>
          <p className="text-xs text-blue-700 leading-relaxed">
            <strong>重要：</strong>ブラウザのキャッシュを消すと記録が消えます。シークレットモードは使用せず、定期的にバックアップ（履歴画面から）を保存してください。
          </p>
        </div>
      </div>

      <main className="w-full max-w-2xl">
        {children}
      </main>
      <footer className="mt-auto py-8 text-slate-400 text-xs text-center">
        <p>&copy; {new Date().getFullYear()} ウェルビーイング・ジャーナル</p>
        <p className="mt-1">University Coursework Module</p>
      </footer>
    </div>
  );
};

import React from 'react';

function ScoreCard({ 
  title, 
  score, 
  icon, 
  explanation 
}: { 
  title: string, 
  score: number, 
  icon: React.ReactNode,
  explanation: string
}) {
  // Determine color based on score
  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-600";
    if (score >= 80) return "text-sky-600";
    if (score >= 70) return "text-amber-600";
    return "text-rose-600";
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-[0_14px_40px_rgba(15,23,42,0.08)] transition-all hover:-translate-y-1 hover:border-sky-200">
      <div className="mb-4 flex items-center">
        <div className="inline-flex items-center rounded-2xl bg-sky-50 px-3 py-2">
          {icon}
          <span className="ml-2 font-semibold text-slate-900">{title}</span>
        </div>
        <div className={`ml-auto text-2xl font-bold ${getScoreColor(score)}`}>
          {score}
        </div>
      </div>
      <p className="text-sm leading-6 text-slate-600">{explanation}</p>
    </div>
  );
}

export default ScoreCard;

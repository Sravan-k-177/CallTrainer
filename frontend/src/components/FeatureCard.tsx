import React from 'react';

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div 
      className="group rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-[0_16px_50px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_20px_60px_rgba(14,165,233,0.14)]"
    >
      <div className="mb-4 inline-flex items-center gap-3 rounded-2xl bg-sky-50 px-4 py-3">
        <div className="text-sky-700">
          {icon}
        </div>
        <span className="font-semibold text-slate-900">{title}</span>
      </div>
      <p className="leading-7 text-slate-600">{description}</p>
    </div>
  );
}

export default FeatureCard;

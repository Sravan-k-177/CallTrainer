import React from 'react';

function EmergencyTypeCard({ 
  color,
  icon,
  title, 
  isSelected = false, 
  onClick 
}: {
  color: string,
  icon: React.ReactNode, 
  title: string, 
  isSelected?: boolean, 
  onClick?: () => void 
  }) {
  return (
    <div
      style={{ backgroundColor: isSelected ? "#eff6ff" : "#ffffff" }}
      className={`rounded-3xl border p-8 text-center transition-all duration-300 cursor-pointer shadow-[0_12px_40px_rgba(15,23,42,0.08)] hover:-translate-y-1 ${
        isSelected 
          ? "border-sky-400 ring-4 ring-sky-100" 
          : "border-slate-200 hover:border-sky-200"
      }`}
      onClick={onClick}
    >
      <div style={{ backgroundImage: color }} className={`mb-4 inline-flex rounded-2xl p-3 shadow-sm`}>
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
    </div>
  );
}

export default EmergencyTypeCard;

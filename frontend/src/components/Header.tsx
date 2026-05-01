import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

function Header() {
  const [language, setLanguage] = useState(() => localStorage.getItem("call_language") ?? "en");

  useEffect(() => {
    localStorage.setItem("call_language", language);
  }, [language]);

  return (
    <header className="sticky top-4 z-30 mx-auto flex w-full max-w-7xl items-center justify-between rounded-full border border-white/70 bg-white/80 px-5 py-4 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl">
      <div className="text-2xl font-bold tracking-tight text-slate-900">
        <Link to="/" className="inline-flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-600 text-white shadow-lg shadow-sky-200">
            <ShieldCheck size={20} />
          </span>
          <span className="bg-gradient-to-r from-sky-700 via-cyan-600 to-teal-500 bg-clip-text text-transparent gradient-animation">
            CallTrainer
          </span>
        </Link>
      </div>
      <div className="flex items-center gap-3">
        <nav className="flex items-center gap-2 text-sm font-medium">
          <Link to="/about" className="rounded-full px-4 py-2 text-slate-600 transition-colors hover:bg-sky-50 hover:text-sky-700">
            About
          </Link>
          <Link to="/about#privacy" className="rounded-full px-4 py-2 text-slate-600 transition-colors hover:bg-sky-50 hover:text-sky-700">
            Privacy
          </Link>
          <Link to="/about#contact" className="rounded-full px-4 py-2 text-slate-600 transition-colors hover:bg-sky-50 hover:text-sky-700">
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Language</span>
          <select
            aria-label="Select language"
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            className="bg-transparent text-sm font-semibold text-slate-800 outline-none"
          >
            <option value="en">English</option>
            <option value="hi">Hindi</option>
          </select>
        </div>
      </div>
    </header>
  );
}

export default Header;

import { useNavigate } from 'react-router-dom';
import { Cpu, ArrowUpRight, Zap, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import FeatureCard from '../components/FeatureCard';

function HomePage() {
  const navigate = useNavigate();

  const navigateToEmergency = () => {
    navigate('/emergency');
  };

  return (
    <div className="space-y-16">
      <section className="mx-auto max-w-6xl text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-sm font-semibold text-sky-700 shadow-sm">
          <Sparkles size={16} />
          Calm, structured emergency response training
        </div>
        <h1 className="mt-6 text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
          <span className="bg-gradient-to-r from-sky-700 via-cyan-600 to-teal-500 bg-clip-text text-transparent">
            Emergency training, reimagined in a lighter visual system.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600 sm:text-xl">
          Train smarter, respond faster, and review calls with clearer feedback. CallTrainer simulates high-pressure
          scenarios so every session feels focused, legible, and easy to follow.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            onClick={navigateToEmergency}
            className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-8 py-3 font-semibold text-white shadow-lg shadow-sky-200 transition-transform hover:-translate-y-0.5 hover:bg-sky-500"
          >
            Get started
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-white/80 bg-white/80 p-6 shadow-[0_14px_40px_rgba(15,23,42,0.06)]">
          <ShieldCheck className="text-sky-600" size={24} />
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Scenario-driven</p>
          <p className="mt-2 text-lg font-semibold text-slate-900">Fire, medical, and traffic drills</p>
        </div>
        <div className="rounded-3xl border border-white/80 bg-white/80 p-6 shadow-[0_14px_40px_rgba(15,23,42,0.06)]">
          <Cpu className="text-teal-600" size={24} />
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">AI assisted</p>
          <p className="mt-2 text-lg font-semibold text-slate-900">Simulated calls with structured analysis</p>
        </div>
        <div className="rounded-3xl border border-white/80 bg-white/80 p-6 shadow-[0_14px_40px_rgba(15,23,42,0.06)]">
          <Zap className="text-amber-500" size={24} />
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Fast feedback</p>
          <p className="mt-2 text-lg font-semibold text-slate-900">Review performance as soon as the call ends</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <FeatureCard 
          icon={<Cpu size={24} />}
          title="AI-Simulated Emergency Calls"
          description="Dynamic, real-world scenarios powered by AI to train responders in handling high-pressure emergency situations effectively."
        />
        <FeatureCard 
          icon={<Zap size={24} />}
          title="Instant Performance Feedback"
          description="Real-time analysis and feedback to improve decision-making, communication, and response efficiency."
        />
        <FeatureCard 
          icon={<ArrowUpRight size={24} />}
          title="Adaptive Learning System"
          description="Customizable training modules that evolve based on performance, ensuring continuous skill development."
        />
      </div>
    </div>
  );
}

export default HomePage;

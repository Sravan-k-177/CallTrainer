import { ArrowRight, ShieldCheck, Sparkles, Users, PhoneCall, FileCheck2 } from 'lucide-react';
import { Link } from 'react-router-dom';

function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl pb-6">
      <section className="overflow-hidden rounded-[2rem] border border-white/80 bg-white/80 p-8 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-12">
        <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700">
          <Sparkles size={16} />
          About CallTrainer
        </div>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
              A calmer, clearer way to train for high-pressure calls.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              CallTrainer simulates emergency phone scenarios so responders can practice clear communication,
              gather the right details faster, and review performance with a simple score after each call.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/emergency"
                className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-6 py-3 font-semibold text-white shadow-lg shadow-sky-200 transition-transform hover:-translate-y-0.5 hover:bg-sky-500"
              >
                Start training
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 transition-transform hover:-translate-y-0.5 hover:border-sky-200 hover:text-sky-700"
              >
                Back to home
              </Link>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                  <ShieldCheck size={20} />
                </span>
                <div>
                  <p className="font-semibold text-slate-900">Focused practice</p>
                  <p className="text-sm text-slate-600">Fire, medical, and traffic scenarios.</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
                  <Users size={20} />
                </span>
                <div>
                  <p className="font-semibold text-slate-900">Built for teams</p>
                  <p className="text-sm text-slate-600">Use it for dispatcher, campus, or volunteer drills.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_14px_40px_rgba(15,23,42,0.06)]">
          <PhoneCall className="mb-4 text-sky-600" size={28} />
          <h2 className="text-xl font-semibold text-slate-900">How it works</h2>
          <p className="mt-3 leading-7 text-slate-600">
            Pick a scenario, enter a number, listen to the simulated call, then review the call summary and score.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_14px_40px_rgba(15,23,42,0.06)]">
          <FileCheck2 className="mb-4 text-teal-600" size={28} />
          <h2 className="text-xl font-semibold text-slate-900">What gets evaluated</h2>
          <p className="mt-3 leading-7 text-slate-600">
            The score screen highlights clarity, response quality, resource awareness, and conversation flow.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_14px_40px_rgba(15,23,42,0.06)]">
          <Sparkles className="mb-4 text-amber-500" size={28} />
          <h2 className="text-xl font-semibold text-slate-900">Why it feels lighter now</h2>
          <p className="mt-3 leading-7 text-slate-600">
            The new visual system uses soft surfaces, bright spacing, and calm accent colors instead of heavy dark panels.
          </p>
        </div>
      </section>

      <section id="privacy" className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_14px_40px_rgba(15,23,42,0.06)] sm:p-10">
        <h2 className="text-3xl font-bold text-slate-900">Privacy</h2>
        <p className="mt-4 max-w-3xl leading-8 text-slate-600">
          This project keeps the interface simple and transparent. If you connect it to live call services, review the
          provider settings and only retain the data you actually need for training.
        </p>
        <ul className="mt-6 grid gap-3 text-slate-600">
          <li>Use the local training flow when you do not want live outbound calls.</li>
          <li>Keep call metadata and transcripts only for the review period you need.</li>
          <li>Replace this section with your own policy text before sharing the app publicly.</li>
        </ul>
      </section>

      <section id="contact" className="mt-8 rounded-[2rem] border border-slate-200 bg-gradient-to-br from-sky-50 to-teal-50 p-8 shadow-[0_14px_40px_rgba(15,23,42,0.06)] sm:p-10">
        <h2 className="text-3xl font-bold text-slate-900">Contact</h2>
        <p className="mt-4 max-w-3xl leading-8 text-slate-600">
          Add your team email, demo contact, or support channel here. This page now gives the header links a real destination
          instead of sending users to an empty anchor.
        </p>
      </section>
    </div>
  );
}

export default AboutPage;

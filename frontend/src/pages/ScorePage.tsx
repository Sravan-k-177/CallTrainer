import { useNavigate, useLocation } from 'react-router-dom';
import { Shield, Clock, MapPin, Phone, Users, Zap, AlertTriangle } from 'lucide-react';
import ScoreCard from '../components/ScoreCard';

type CallAnalysis = {
  call_summary?: string;
  in_voicemail?: boolean;
  user_sentiment?: string;
  call_successful?: boolean;
  custom_analysis_data?: Record<string, unknown>;
};

type CallData = {
  call_id?: string;
  call_status?: string;
  status?: string;
  scenario?: string;
  transcript?: string;
  call_analysis?: CallAnalysis | null;
  disconnection_reason?: string;
  duration_ms?: number;
  mode?: string;
};

function clampScore(value: number) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function getOverallScore(callData?: CallData) {
  if (!callData?.call_analysis) {
    return 75;
  }

  const analysis = callData.call_analysis;
  let score = 68;

  if (analysis.call_successful) {
    score += 18;
  }

  if (!analysis.in_voicemail) {
    score += 4;
  }

  if (callData.duration_ms && callData.duration_ms > 30000) {
    score += 4;
  }

  if (analysis.user_sentiment === 'Positive') {
    score += 4;
  }

  if (callData.disconnection_reason === 'agent_hangup') {
    score += 2;
  }

  return clampScore(score);
}

function scoreFromTranscript(transcript: string | undefined, patterns: RegExp[], baseline: number) {
  if (!transcript) {
    return baseline;
  }

  const matched = patterns.some((pattern) => pattern.test(transcript.toLowerCase()));
  return matched ? clampScore(baseline + 15) : clampScore(baseline - 5);
}

function ScorePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    emergencyType = 'Emergency',
    language,
    callData,
  } = (location.state || {}) as { emergencyType?: string; callData?: CallData };

  const transcript = callData?.transcript;
  const analysis = callData?.call_analysis;
  const overallScore = getOverallScore(callData);

  const scoreCategories = [
    {
      title: "Response Time",
      score: scoreFromTranscript(transcript, [/help/, /hurry/, /ambulance/, /fire brigade/], 84),
      icon: <Clock className="text-sky-600" size={24} />,
      explanation: "How quickly the caller and dispatcher converged on the emergency details"
    },
    {
      title: "Location Clarity",
      score: scoreFromTranscript(transcript, [/dorm/, /road/, /street/, /lane/, /highway/, /address/], 82),
      icon: <MapPin className="text-teal-600" size={24} />,
      explanation: "Whether the location was conveyed clearly during the call"
    },
    {
      title: "Communication",
      score: scoreFromTranscript(transcript, [/doctor/, /police/, /ambulance/, /fire/, /yes/, /no/], 86),
      icon: <Phone className="text-cyan-600" size={24} />,
      explanation: "How naturally and clearly the emergency conversation flowed"
    },
    {
      title: "Resource Awareness",
      score: scoreFromTranscript(transcript, [/people/, /students/, /family/, /injured/, /coughing/], 80),
      icon: <Users className="text-amber-600" size={24} />,
      explanation: "How well the caller identified people nearby and immediate risks"
    },
    {
      title: "Incident Severity",
      score: scoreFromTranscript(transcript, [/fire/, /smoke/, /crash/, /pain/, /injured/], 90),
      icon: <AlertTriangle className="text-rose-600" size={24} />,
      explanation: "How strongly the situation was expressed and escalated"
    },
    {
      title: "System Efficiency",
      score: analysis?.call_successful ? 88 : 70,
      icon: <Zap className="text-sky-600" size={24} />,
      explanation: "Whether the AI training flow completed cleanly"
    }
  ];

  const navigateToEmergency = () => {
    navigate('/emergency');
  };

  return (
    <div className="mx-auto max-w-6xl">
      <div className="text-center">
        <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
          <span className="bg-gradient-to-r from-sky-700 via-cyan-600 to-teal-500 bg-clip-text text-transparent">
            Emergency response score
          </span>
        </h1>
        <p className="subtitle mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          Analysis for your {emergencyType} request.
        </p>
        {language && (
          <p className="mt-2 text-sm font-medium uppercase tracking-[0.2em] text-slate-400">
            Language: {language === 'hi' ? 'Hindi' : 'English'}
          </p>
        )}
      </div>

      <div className="mx-auto mt-12 max-w-4xl text-center">
        <div className="inline-block rounded-[2rem] border border-sky-100 bg-white/90 p-10 shadow-[0_18px_60px_rgba(15,23,42,0.08)]">
          <div className="mb-4 flex items-center justify-center">
            <Shield className="mr-3 text-sky-600" size={32} />
            <h2 className="text-2xl font-bold text-slate-900">Overall AI call score</h2>
          </div>
          <div className="mb-4 bg-gradient-to-r from-sky-700 via-cyan-600 to-teal-500 bg-clip-text text-8xl font-bold text-transparent">
            {overallScore}
          </div>
          <p className="text-slate-600">
            {analysis?.call_summary || 'Waiting for call analysis.'}
          </p>
          {callData?.call_id && (
            <p className="mt-3 text-xs text-slate-400">
              Call ID: {callData.call_id}
            </p>
          )}
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {scoreCategories.map((category, index) => (
          <ScoreCard
            key={index}
            title={category.title}
            score={category.score}
            icon={category.icon}
            explanation={category.explanation}
          />
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-4xl rounded-[2rem] border border-slate-200 bg-white/90 p-8 shadow-[0_18px_60px_rgba(15,23,42,0.06)]">
        <h3 className="text-xl font-semibold text-slate-900">Call summary</h3>
        <p className="mt-3 text-slate-600">
          {analysis?.call_summary || 'No analysis returned yet. If the call is live, wait a little longer and refresh the result.'}
        </p>
        {transcript && (
          <pre className="mt-4 overflow-x-auto rounded-2xl bg-slate-50 p-4 whitespace-pre-wrap text-sm leading-7 text-slate-700">
            {transcript}
          </pre>
        )}
      </div>

      <div className="mt-12 flex justify-center pb-4">
        <button
          onClick={navigateToEmergency}
          className="flex items-center rounded-full border border-slate-200 bg-white px-8 py-3 font-semibold text-slate-700 shadow-sm transition-transform hover:-translate-y-0.5 hover:border-sky-200 hover:text-sky-700"
        >
          Back
        </button>
      </div>
    </div>
  );
}

export default ScorePage;

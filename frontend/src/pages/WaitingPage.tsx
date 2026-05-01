import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

export default function WaitingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { phoneNumber, emergencyType, language, callId, mode, agentId, scenario } = location.state || {};
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isLoadingResult, setIsLoadingResult] = useState(Boolean(callId));
  const apiBaseUrl = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:5000";

  const handleContinue = (callData?: unknown) => {
    navigate('/score', { 
      state: { 
        phoneNumber, 
        emergencyType,
        language,
        callId,
        agentId,
        scenario,
        mode,
        callData,
      } 
    });
  };

  React.useEffect(() => {
    if (!callId) {
      return;
    }

    let isMounted = true;

    const pollCall = async () => {
      try {
        const response = await axios.get(`${apiBaseUrl}/calls/${callId}`);
        const callData = response.data;

        if (!isMounted) {
          return;
        }

        if (callData.call_status === 'ended' || callData.status === 'ended' || callData.call_analysis) {
          setIsLoadingResult(false);
          handleContinue(callData);
        }
      } catch (error) {
        console.error('Failed to fetch call status:', error);
      }
    };

    pollCall();
    const interval = setInterval(pollCall, 5000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [apiBaseUrl, callId]);

  // Update elapsed time every second
  React.useEffect(() => {
    const interval = setInterval(() => {
      setElapsedTime(prev => prev + 1);
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);

  // Format elapsed time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-4xl items-center justify-center">
      <div className="w-full rounded-[2rem] border border-white/80 bg-white/85 p-8 text-center shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-12">
        <div className="mb-12">
          <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            <span className="bg-gradient-to-r from-sky-700 via-cyan-600 to-teal-500 bg-clip-text text-transparent">
              Emergency call in progress
            </span>
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            Please stay on this page while the call is continuing.
          </p>
        </div>

        <div className="relative mx-auto flex h-52 w-52 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-sky-100/80 animate-ping" />
          <div className="absolute inset-6 rounded-full bg-cyan-100/90 animate-ping [animation-delay:300ms]" />
          <div className="absolute inset-12 rounded-full bg-teal-100/90 animate-ping [animation-delay:600ms]" />
          <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-sky-600 to-teal-500 shadow-[0_20px_50px_rgba(14,165,233,0.25)]">
            <div className="h-16 w-16 rounded-full bg-white/90 shadow-inner" />
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-slate-200 bg-slate-50 px-6 py-5">
          <div className="mb-3 flex items-center justify-center gap-2">
            <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-lg font-semibold text-slate-900">
              Call Duration: <span className="font-mono text-sky-700">{formatTime(elapsedTime)}</span>
            </p>
          </div>
          <p className="text-sm text-slate-600">
            {isLoadingResult
              ? 'Waiting for the AI caller to finish the training call...'
              : 'Call analysis is ready.'}
          </p>
          <button
            onClick={() => handleContinue()}
            className="mt-6 rounded-full bg-sky-600 px-8 py-3 font-semibold text-white shadow-lg shadow-sky-200 transition-transform hover:-translate-y-0.5 hover:bg-sky-500"
          >
            View emergency score
          </button>
        </div>
      </div>
    </div>
  );
}

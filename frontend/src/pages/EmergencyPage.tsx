import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import EmergencyTypeCard from "../components/EmergencyTypeCard";
import axios from "axios";
import { Flame, Cross, Car } from "lucide-react";

function EmergencyPage() {
  const apiBaseUrl = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:5000";
  const countryCode = import.meta.env.VITE_COUNTRY_CODE ?? "+91";
  const make_call = async (type: string, num: string, language: string) => {
    const response = await axios.post(`${apiBaseUrl}/call`, { type, num, language });
    return response.data;
  };

  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [selectedEmergency, setSelectedEmergency] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState(false);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    setPhoneNumber(value);
    setPhoneError(value.length > 0 && (!/^[6-9]\d{9}$/.test(value)));
  };

  const isFormValid = /^[6-9]\d{9}$/.test(phoneNumber) && selectedEmergency !== null;

  const navigateToHome = () => {
    navigate("/");
  };

  const handleSubmit = async () => {
    if (!isFormValid) {
      return;
    }

    try {
      const scenarioType =
        selectedEmergency === "Fire Emergency"
          ? "fire"
          : selectedEmergency === "Medical Emergency"
            ? "medical"
            : "traffic";
      const language = localStorage.getItem("call_language") ?? "en";
      const callData = await make_call(scenarioType, phoneNumber, language);
      navigate("/waiting", {
        state: {
          phoneNumber,
          emergencyType: selectedEmergency,
          language,
          callId: callData.call_id,
          agentId: callData.agent_id,
          scenario: callData.scenario,
          mode: callData.mode,
        },
      });
    } catch (error) {
      console.error("Error making the call:", error);
      alert(
        "Unable to reach the backend. Make sure the Flask server is running on port 5000."
      );
    }
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="rounded-[2rem] border border-white/80 bg-white/85 p-8 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-10">
        <div className="text-center">
          <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            <span className="bg-gradient-to-r from-sky-700 via-cyan-600 to-teal-500 bg-clip-text text-transparent">
              Choose an emergency type
            </span>
          </h1>
          <p className="subtitle mx-auto mt-6 max-w-3xl text-lg text-slate-600">
            Select the type of emergency you want to respond to and enter your contact details for a training session.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <div className="mb-4">
            <label htmlFor="phone" className="mb-2 block font-medium text-slate-700">
              Phone Number (required)
            </label>
            <div className="flex overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="flex items-center border-r border-slate-200 bg-slate-50 px-4 py-3 text-slate-700">
                <span>{countryCode}</span>
              </div>
              <input
                type="tel"
                id="phone"
                value={phoneNumber}
                onChange={handlePhoneChange}
                placeholder="Enter a 10-digit Indian mobile number"
                className={`flex-1 bg-white px-4 py-3 tracking-widest text-slate-900 focus:outline-none ${
                  phoneError
                    ? "ring-2 ring-rose-400"
                    : "focus:ring-2 focus:ring-sky-400"
                }`}
                maxLength={10}
              />
            </div>
            {phoneError && (
              <p className="mt-2 text-sm text-rose-600">
                Phone number must start with 6, 7, 8, or 9 and be exactly 10 digits.
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <EmergencyTypeCard
            color="linear-gradient(135deg,rgb(255, 219, 194) 0%, rgb(255, 243, 205) 100%)"
            icon={<Flame className="text-rose-600" size={36} />}
            title="Fire Emergency"
            isSelected={selectedEmergency === "Fire Emergency"}
            onClick={() => setSelectedEmergency("Fire Emergency")}
          />
          <EmergencyTypeCard
            color="linear-gradient(135deg,rgb(234, 216, 255) 0%, rgb(214, 238, 255) 100%)"
            icon={<Cross className="text-emerald-600" size={36} />}
            title="Medical Emergency"
            isSelected={selectedEmergency === "Medical Emergency"}
            onClick={() => setSelectedEmergency("Medical Emergency")}
          />
          <EmergencyTypeCard
            color="linear-gradient(135deg,rgb(214, 238, 255) 0%, rgb(220, 252, 231) 100%)"
            icon={<Car className="text-sky-700" size={36} />}
            title="Traffic Accident"
            isSelected={selectedEmergency === "Traffic Accident"}
            onClick={() => setSelectedEmergency("Traffic Accident")}
          />
        </div>

        <div className="mt-10 flex justify-center gap-4">
          <button
            onClick={navigateToHome}
            className="rounded-full border border-slate-200 bg-white px-8 py-3 font-semibold text-slate-700 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 hover:border-sky-200 hover:text-sky-700"
          >
            Back
          </button>
          <button
            disabled={!isFormValid}
            onClick={handleSubmit}
            className={`rounded-full px-8 py-3 font-semibold transition-all duration-300 ${
              isFormValid
                ? "bg-sky-600 text-white shadow-lg shadow-sky-200 hover:-translate-y-0.5 hover:bg-sky-500"
                : "cursor-not-allowed bg-slate-200 text-slate-400"
            }`}
          >
            Submit emergency request
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmergencyPage;

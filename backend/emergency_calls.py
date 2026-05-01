import json
import os
import time
import urllib.error
import urllib.request
import uuid
from dataclasses import dataclass
from typing import Any

try:
    from dotenv import load_dotenv
except ImportError:  # pragma: no cover - optional dependency

    def load_dotenv():
        return None



load_dotenv()


@dataclass(frozen=True)
class ScenarioConfig:
    key: str
    label: str
    begin_message: str


SCENARIOS: dict[str, ScenarioConfig] = {
    "fire": ScenarioConfig(
        key="fire",
        label="Fire emergency",
        begin_message="Hello? Please help, there's smoke on my floor.",
    ),
    "medical": ScenarioConfig(
        key="medical",
        label="Medical emergency",
        begin_message="Please hurry, I need an ambulance right now.",
    ),
    "traffic": ScenarioConfig(
        key="traffic",
        label="Traffic accident",
        begin_message="Hello, there has been a crash and I need help immediately.",
    ),
}

INDIA_COUNTRY_CODE = os.getenv("CALL_COUNTRY_CODE", "+91")
RETELL_API_KEY = os.getenv("RETELL_API_KEY")
RETELL_BASE_URL = os.getenv("RETELL_BASE_URL", "https://api.retellai.com")
RETELL_AGENT_ID = os.getenv("RETELL_AGENT_ID")
RETELL_FROM_NUMBER = os.getenv("RETELL_FROM_NUMBER") or os.getenv("TWILIO_PHONE_NUMBER") or "+914504000003"

_MOCK_CALLS: dict[str, dict[str, Any]] = {}


def _retell_request(method: str, path: str, payload: dict[str, Any] | None = None) -> dict[str, Any]:
    if not RETELL_API_KEY:
        raise RuntimeError("RETELL_API_KEY is not configured.")

    body = json.dumps(payload or {}).encode("utf-8") if payload is not None else None
    request = urllib.request.Request(
        url=f"{RETELL_BASE_URL}{path}",
        data=body,
        method=method,
        headers={
            "Authorization": f"Bearer {RETELL_API_KEY}",
            "Content-Type": "application/json",
        },
    )

    try:
        with urllib.request.urlopen(request, timeout=60) as response:
            response_body = response.read().decode("utf-8")
            return json.loads(response_body) if response_body else {}
    except urllib.error.HTTPError as exc:  # pragma: no cover - network/runtime safety
        error_body = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"Retell API error {exc.code}: {error_body}") from exc


def _create_mock_call(kind: str, num: str, language: str) -> dict[str, Any]:
    scenario = SCENARIOS[kind]
    call_id = f"mock_{uuid.uuid4().hex[:12]}"
    transcript = (
        f"Agent: {scenario.begin_message}\n"
        f"User: I am here, tell me what happened.\n"
        f"Agent: I need help with a {scenario.label.lower()}.\n"
        f"User: Where exactly are you?\n"
        f"Agent: Somewhere in India.\n"
    )
    analysis = {
        "call_summary": f"Mock call for {scenario.label.lower()} training.",
        "in_voicemail": False,
        "user_sentiment": "Neutral",
        "call_successful": True,
        "custom_analysis_data": {
            "scenario": scenario.key,
            "score_hint": 86,
        },
    }
    payload = {
        "call_id": call_id,
        "agent_id": "mock_agent",
        "mode": "mock",
        "status": "ended",
        "from_number": RETELL_FROM_NUMBER,
        "to_number": f"{INDIA_COUNTRY_CODE}{num}",
        "created_at": int(time.time() * 1000),
        "scenario": scenario.key,
        "language": language,
        "transcript": transcript,
        "call_analysis": analysis,
        "call_status": "ended",
        "disconnection_reason": "agent_hangup",
    }
    _MOCK_CALLS[call_id] = payload
    return payload


def start_ai_call(kind: str, num: str, language: str = "en") -> dict[str, Any]:
    if kind not in SCENARIOS:
        raise ValueError(f"Unknown scenario kind: {kind}")

    scenario = SCENARIOS[kind]
    from_number = RETELL_FROM_NUMBER
    to_number = f"{INDIA_COUNTRY_CODE}{num}"

    if not RETELL_API_KEY:
        return _create_mock_call(kind, num, language)

    if not RETELL_AGENT_ID:
        raise RuntimeError("RETELL_AGENT_ID is not configured.")

    call_response = _retell_request(
        "POST",
        "/v2/create-phone-call",
        {
            "from_number": from_number,
            "to_number": to_number,
            "override_agent_id": RETELL_AGENT_ID,
            "metadata": {
                "scenario": scenario.key,
                "caller_name": scenario.label,
                "training_mode": "emergency_call",
                "language": language,
            },
        },
    )

    return {
        "call_id": call_response["call_id"],
        "agent_id": call_response.get("agent_id", RETELL_AGENT_ID),
        "mode": "live",
        "status": call_response.get("call_status", "registered"),
        "from_number": from_number,
        "to_number": to_number,
        "scenario": scenario.key,
        "language": language,
    }


def get_call_details(call_id: str) -> dict[str, Any]:
    if call_id in _MOCK_CALLS:
        return _MOCK_CALLS[call_id]

    if not RETELL_API_KEY:
        return {
            "call_id": call_id,
            "mode": "mock",
            "status": "ended",
            "call_status": "ended",
            "transcript": "",
            "call_analysis": {
                "call_summary": "Mock call data is unavailable because the backend is running without Retell.",
                "in_voicemail": False,
                "user_sentiment": "Neutral",
                "call_successful": True,
                "custom_analysis_data": {},
            },
        }

    call_response = _retell_request("GET", f"/v2/get-call/{call_id}")
    return {
        "call_id": call_response["call_id"],
        "agent_id": call_response.get("agent_id"),
        "mode": "live",
        "status": call_response.get("call_status"),
        "call_status": call_response.get("call_status"),
        "from_number": call_response.get("from_number"),
        "to_number": call_response.get("to_number"),
        "scenario": call_response.get("metadata", {}).get("scenario"),
        "language": call_response.get("metadata", {}).get("language"),
        "transcript": call_response.get("transcript", ""),
        "call_analysis": call_response.get("call_analysis"),
        "disconnection_reason": call_response.get("disconnection_reason"),
        "duration_ms": call_response.get("duration_ms"),
    }

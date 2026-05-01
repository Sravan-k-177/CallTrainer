import os

from flask import Flask, jsonify, request
from flask_cors import CORS

try:
    from emergency_calls import get_call_details, start_ai_call
except ModuleNotFoundError:  # pragma: no cover - supports package imports
    from backend.emergency_calls import get_call_details, start_ai_call

app = Flask(__name__)
CORS(app)

INDIA_COUNTRY_CODE = "+91"


def _error(message: str, status: int = 400):
    return jsonify({"message": message}), status


def _handle_call():
    data = request.get_json(silent=True) or {}
    kind = str(data.get("type", "")).strip().lower()
    num = str(data.get("num", "")).strip()
    language = str(data.get("language", "en")).strip().lower() or "en"

    if kind not in {"fire", "medical", "traffic"}:
        return _error("Type must be one of: fire, medical, traffic.")

    if not num.isdigit() or len(num) != 10 or num[0] not in "6789":
        return _error("Phone number must be a valid 10-digit Indian mobile number.")

    try:
        result = start_ai_call(kind, num, language)
    except Exception as exc:  # pragma: no cover - runtime safety
        app.logger.exception("Failed to create %s call", kind)
        return jsonify(
            {
                "message": f"Failed to start the {kind} call.",
                "error": str(exc),
            }
        ), 502

    return jsonify(
        {
            "message": f"{kind.title()} call initiated for {INDIA_COUNTRY_CODE}{num}.",
            "call_id": result["call_id"],
            "agent_id": result.get("agent_id"),
            "mode": result["mode"],
            "scenario": result.get("scenario"),
            "from_number": result["from_number"],
            "to_number": result["to_number"],
            "language": result.get("language", language),
        }
    )


@app.get("/health")
def health():
    return jsonify({"status": "ok"})


@app.post("/call")
def call():
    return _handle_call()


@app.get("/calls/<call_id>")
def call_details(call_id: str):
    return jsonify(get_call_details(call_id))


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=int(os.getenv("PORT", "5000")))

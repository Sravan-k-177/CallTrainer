# CallTrainer

CallTrainer is a training app for emergency contact responders in India. It places a live AI phone caller into an emergency scenario, lets the responder handle the call, and then shows the transcript plus a training score.

## Project Layout

- `frontend/` - Vite + React app
- `backend/` - Flask API that starts emergency calls and fetches analysis

## What You Need

- Node.js 18+
- Python 3.10+
- A working backend virtual environment in `backend/venv/`
- A Retell AI account if you want live AI callers

## Install

Frontend dependencies:

```bash
cd frontend
npm install
```

Backend Python dependencies:

```bash
cd backend
./venv/bin/pip install -r requirements.txt
```

## Run

From the repository root, start both apps with:

```bash
npm run dev
```

That command runs:

- Flask on `http://127.0.0.1:5000`
- Vite on `http://127.0.0.1:5173`

## Environment Variables

Optional backend variables:

- `RETELL_API_KEY` - enables live Retell phone calls
- `RETELL_AGENT_ID` - the existing Retell agent to call
- `RETELL_FROM_NUMBER` - outbound number used by Retell, usually your Twilio number
- `TWILIO_PHONE_NUMBER` - fallback outbound number if `RETELL_FROM_NUMBER` is not set
- `CALL_COUNTRY_CODE` - defaults to `+91`

Optional frontend variable:

- `VITE_API_URL` - backend base URL if it is not running on `http://127.0.0.1:5000`
- `VITE_COUNTRY_CODE` - defaults to `+91`

## Notes

- If `RETELL_API_KEY` is not set, the backend falls back to mock calls so the UI still works for development.
- The backend now uses a single `POST /call` route and forwards the scenario type to your existing Retell agent.
- The score screen is now derived from the call transcript and Retell call analysis when available.

# HmongEdu Backend (FastAPI)

Modular backend for the HmongEdu educational platform.

## Features
- **English Reading Module:** AI-powered paragraph analysis.
- **Shared AI Agent:** Structured linguistic analysis using Gemini 1.5.
- **Shared Audio Service:** Google Text-to-Speech integration.
- **PostgreSQL Persistence:** Structured storage for paragraphs, sentences, and vocabulary.

## Setup

1. **Virtual Environment:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   ```

2. **Environment Variables:**
   Copy `.env.example` to `.env` and fill in your keys.
   ```bash
   cp .env.example .env
   ```

3. **Database:**
   The project uses PostgreSQL. Ensure you have it running (via Docker Compose).

4. **Run Server:**
   ```bash
   uvicorn app.main:app --reload
   ```

## Testing
```bash
export PYTHONPATH=$PYTHONPATH:.
pytest
```

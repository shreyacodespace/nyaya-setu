# Nyaya Setu AI
    python -m venv venv && source venv/bin/activate    # Windows: venv\Scripts\activate
    pip install -r requirements.txt
    cp .env.example .env                               # add your GROQ_API_KEY
    uvicorn app:app --reload                           # open http://localhost:8000
FastAPI serves both frontend and API. The key stays on the server.
Groq: get a key at console.groq.com; change GROQ_MODEL if that model is retired.
OCR: install Tesseract (add the Hindi pack and set OCR_LANG=eng+hin for Hindi scans).

Done: landing page, 3D scale, document upload, chat, clauses, rights library, ActionPath, legal aid search.
Needs setup: Groq key, Tesseract.
Not included: Next.js/Tailwind, PostgreSQL/pgvector (retrieval is keyword match over kb.py, so Hindi questions often match no source), accounts, saved documents, location detection, full Hindi UI.
Verify kb.py entries and links against official sources before presenting.

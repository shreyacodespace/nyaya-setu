
   # ⚖️ NyayaSetu AI
### Complex Laws. Clear Rights. Confident Decisions.

**An AI-powered legal information and document assistance platform designed to make legal awareness more accessible, understandable and actionable.**

NyayaSetu AI aims to bridge the gap between ordinary citizens and complex legal information through AI-assisted document analysis, simplified explanations, rights awareness and guided access to public legal resources.

PROTOTYPE LINK - https://nyaya-setu-e97n.onrender.com/

> **Our belief:** Understanding your rights should not require a law degree.

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Problem Statement](#-problem-statement)
- [Our Solution](#-our-solution)
- [Key Features](#-key-features)
- [How It Works](#-how-it-works)
- [Technical Architecture](#-technical-architecture)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Installation and Setup](#-installation-and-setup)
- [Environment Configuration](#-environment-configuration)
- [Running the Application](#-running-the-application)
- [Current Implementation](#-current-implementation)
- [Limitations](#-current-limitations)
- [Future Scope](#-future-scope)
- [Team and Contributions](#-team-and-contributions)
- [Development Tools](#-development-tools)
- [Disclaimer](#-disclaimer)

---

## 🌐 Overview

NyayaSetu AI is an AI-powered legal information platform built to simplify the way people interact with legal documents and understand their basic rights.

Legal documents often contain complicated terminology, lengthy clauses and unfamiliar obligations. For individuals without a legal background, understanding these documents can become challenging.

NyayaSetu brings multiple forms of assistance into a single platform:

- AI-assisted document summarisation.
- Simplified explanations of legal terminology.
- General legal-awareness conversations.
- Important clause identification.
- Rights awareness.
- Structured action checklists.
- Discovery of legal-aid and public-service resources.

The platform is designed as an accessible first point of legal information assistance, not as a replacement for qualified legal professionals.

---

## 🚨 Problem Statement

Access to legal information does not necessarily mean understanding it.

Ordinary citizens may encounter several challenges:

1. **Complex Legal Language:** Legal documents frequently use technical terminology that is difficult for non-specialists.
2. **Limited Legal Awareness:** People may not know about basic rights, protections or available support mechanisms.
3. **Overlooked Clauses:** Important obligations, conditions and deadlines can get lost in lengthy documents.
4. **Fragmented Information:** Relevant legal information and government resources are distributed across different platforms.
5. **Lack of Direction:** Even after identifying a problem, individuals may not know what steps they can consider next.

### Our Approach

NyayaSetu AI combines document processing, AI-assisted explanations, a built-in knowledge base and guided information access into one interface.

---

## 💡 Our Solution

The platform follows a citizen-centric approach:

**Upload → Understand → Explore → Act**

Instead of expecting users to interpret complicated legal information independently, NyayaSetu helps break information into more understandable sections and presents possible next steps.

---

## ✨ Key Features

### 1. Smart Document Analyzer
- Upload legal documents for processing.
- Extract text from supported PDF files.
- Generate AI-assisted simplified explanations and summaries.
- Make lengthy documents easier to navigate.

### 2. Ask Nyaya
- AI-powered conversational interface.
- Supports general legal-awareness questions.
- Designed for Hindi and English interactions.
- Provides simplified, natural-language explanations.

### 3. Clause Intelligence
- Helps identify potentially important clauses.
- Highlights relevant obligations, conditions and deadlines where identifiable from the document.
- Presents document information in a more organised format.

### 4. Know Your Rights
- Dedicated legal-awareness library.
- Covers areas such as consumer, tenant, employment and women's rights.
- Makes basic legal information easier to explore.

### 5. ActionPath
- Converts information into structured checklists.
- Helps users organise possible next steps.
- Makes the process of exploring available options less overwhelming.

### 6. Legal Aid Connect
- Provides access to relevant legal-aid and public-service resources.
- Helps users discover official information and assistance links.

### 7. Interactive 3D Experience
- Three-dimensional justice scale representing the platform's core philosophy.
- Interactive paper-sorting machine.
- Built using Three.js to create a more engaging visual experience.

---

## ⚙️ How It Works

NyayaSetu follows a multi-stage processing workflow.

**Step 1 — User Input**

Users either upload a document or submit a question through the platform.

**Step 2 — Request Validation**

The FastAPI backend receives the request and uses Pydantic for input validation.

**Step 3 — Document Processing**

Depending on the input:

- PyMuPDF extracts text from digital PDFs.
- Tesseract OCR recognises text from image-based documents.
- Pillow assists with image processing.

**Step 4 — Knowledge Retrieval**

For relevant queries, the application uses keyword-based matching against its built-in knowledge base (`kb.py`) to identify potentially useful information.

**Step 5 — AI Integration**

The backend communicates with the configured Groq language model through HTTPX.

The extracted document content or relevant context is used to generate AI-assisted explanations.

**Step 6 — Response Delivery**

The backend returns the processed response to the frontend, where information is presented through the platform's interface.

### Simplified Architecture

```text
             USER
               |
               v
       HTML / CSS / JS
          FRONTEND
               |
          HTTP Requests
               |
               v
        PYTHON FASTAPI
           BACKEND
               |
       +-------+-------+
       |       |       |
       v       v       v
    PDF/OCR  KNOWLEDGE  GROQ API
   PROCESSING  BASE       |
       |       |          |
       +-------+----------+
               |
               v
       PROCESSED RESPONSE
               |
               v
        USER INTERFACE
```

---

## 🛠️ Technical Architecture

NyayaSetu uses a lightweight frontend and Python-based backend architecture.

### Frontend

- HTML5 for webpage structure.
- CSS3 for layouts, styling and responsive interface design.
- Vanilla JavaScript for interactions and API communication.
- Google Fonts for typography:
  - Playfair Display
  - Inter
  - Noto Sans Devanagari

### 3D Visualisation

- Three.js r128.
- Interactive justice scale.
- 3D paper-sorting machine.

### Backend

- Python for application logic.
- FastAPI for API development.
- Uvicorn as the ASGI server.
- Pydantic for request validation.
- HTTPX for external API communication.
- python-dotenv for environment configuration.

### Artificial Intelligence

- Groq API for language model integration.
- Default model: `openai/gpt-oss-120b`.
- Configurable through environment variables.

### Document Processing

| Technology | Purpose |
|---|---|
| PyMuPDF | PDF text extraction |
| Tesseract OCR | Text recognition from scanned images |
| pytesseract | Python integration for Tesseract |
| Pillow | Image processing |

### Information Retrieval

- Custom built-in knowledge base.
- Implemented in `kb.py`.
- Keyword-based matching to retrieve potentially relevant information.

### Storage

- Browser `localStorage`.
- Used for chat history and checklists.
- No central database is currently implemented.

---

## 📂 Project Structure

```text
nyaya-setu/
│
├── app.py                  # FastAPI backend and API routes
├── kb.py                   # Built-in knowledge base
├── requirements.txt        # Python dependencies
├── .env.example            # Environment configuration template
├── .env                    # Local environment variables
│
├── index.html              # Main frontend interface
│
└── static/
    ├── style.css           # UI styling
    ├── app.js              # Frontend interactions
    └── theme.js            # Theme-related functionality
```

*Note: The structure above describes the main application files; additional assets or modules may be present in the repository.*

---

## 🚀 Installation and Setup

Follow these instructions to run NyayaSetu locally.

### Prerequisites

Make sure you have installed:

- Python 3.10 or later.
- pip.
- Git.
- A modern web browser.
- Tesseract OCR (optional, required for OCR functionality).
- A Groq API key.

### 1. Clone the Repository

```bash
git clone https://github.com/shreyacodespace/nyaya-setu.git

cd nyaya-setu
```

### 2. Create a Virtual Environment

**Windows PowerShell:**

```powershell
python -m venv venv

.\venv\Scripts\Activate.ps1
```

If PowerShell blocks activation, you can use:

```powershell
.\venv\Scripts\activate.bat
```

**Linux / macOS:**

```bash
python3 -m venv venv

source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create your local environment file:

**Windows:**

```powershell
Copy-Item .env.example .env
```

**Linux / macOS:**

```bash
cp .env.example .env
```

Open `.env` and add your API configuration.

### 5. Start the Application

```bash
uvicorn app:app --reload
```

Open the following address in your browser:

**http://localhost:8000**

FastAPI serves both the frontend and backend, so a separate frontend development server is not required.

---

## 🔐 Environment Configuration

NyayaSetu uses environment variables to manage API configuration.

Example `.env`:

```env
GROQ_API_KEY=your_groq_api_key_here

GROQ_MODEL=openai/gpt-oss-120b

OCR_LANG=eng
```

For Hindi OCR, configure the required Hindi language data in Tesseract and use:

```env
OCR_LANG=eng+hin
```

### Groq API Setup

1. Visit https://console.groq.com/
2. Create or access your Groq account.
3. Generate an API key.
4. Add the key to your `.env` file.
5. Ensure the configured model is available for your API account.

**Security:** Never commit `.env` or expose API keys in frontend JavaScript or public repositories.

---

## 🧪 Current Implementation

The following components are part of the implemented prototype:

| Component | Implementation Status |
|---|---|
| Landing page | Implemented |
| Interactive 3D justice scale | Implemented |
| Document upload interface | Implemented |
| PDF text extraction | Implemented |
| OCR integration | Available with Tesseract setup |
| AI-powered chat | Implemented with Groq configuration |
| Clause analysis interface | Implemented |
| Rights Library | Implemented |
| ActionPath | Implemented |
| Legal Aid Connect | Implemented |
| Browser-side chat history | Implemented |
| Browser-side checklist storage | Implemented |

---

## ⚠️ Current Limitations

NyayaSetu is an early-stage hackathon prototype. Some features require additional configuration or further development.

- OCR requires a separate Tesseract installation and appropriate language packs.
- Hindi OCR requires the Hindi language data to be installed.
- Knowledge retrieval currently uses keyword matching rather than semantic embeddings or vector search.
- Hindi questions may not consistently retrieve relevant knowledge-base entries.
- The built-in knowledge base requires further verification and expansion using authoritative legal sources.
- There is no PostgreSQL, Supabase or pgvector integration in the current implementation.
- User authentication and account management are not implemented.
- Saved documents are not stored in a central database.
- Location detection is not implemented.
- The complete interface is not yet localised into Hindi.
- AI-generated explanations require independent verification.

---

## 🔭 Future Scope

NyayaSetu has several opportunities for further development.

### 1. Advanced Retrieval System
Introduce embedding-based semantic search and vector databases to improve retrieval accuracy and multilingual query understanding.

### 2. Verified Legal Knowledge Base
Expand the knowledge base using verified legal materials, official government portals and authoritative sources.

### 3. Multilingual Accessibility
Expand support for Indian regional languages, including complete Hindi interface localisation.

### 4. Advanced Document Intelligence
Introduce document comparison, improved clause classification, deadline extraction and more comprehensive document analysis.

### 5. Secure User Accounts and Storage
Explore authentication, encrypted document storage and database-backed user history.

### 6. Voice-Based Assistance
Introduce speech-to-text and text-to-speech capabilities to improve accessibility.

### 7. Improved Legal Aid Discovery
Explore location-aware discovery of relevant legal-aid services and public assistance centres.

---

## 👩‍💻 Team and Contributions

**Team Name: Code Coven**

A two-member team collaborating to develop an AI-powered legal information and accessibility platform during a four-day development sprint.

| Team Member | Role | Responsibilities |
|---|---|---|
| Teena Singh | Frontend & UI/UX Lead | Interface design, frontend development, feature screens and frontend-backend integration. |
| Shreya | Backend & AI Integration Lead | FastAPI backend, document processing, Groq API integration, prompt development and backend testing. |

### Shared Contributions

- Problem identification and brainstorming.
- Feature planning and architecture discussions.
- Integration and debugging.
- Testing and documentation.
- Final presentation and demonstration.

---

## 🔧 Development Tools

| Tool | Purpose |
|---|---|
| Visual Studio Code | Development environment |
| Git & GitHub | Version control and collaboration |
| ChatGPT / Claude | Development assistance, debugging and ideation |
| Groq API | Language model integration |
| Three.js | 3D visualisation |
| Tesseract | OCR engine |

---

## ⚖️ Disclaimer

NyayaSetu AI is an informational and educational prototype.

It is not a law firm, does not establish an advocate-client relationship and does not provide professional legal representation.

AI-generated responses may contain inaccuracies, omissions or outdated information. Users should independently verify legal information through authoritative sources and consult qualified legal professionals before making important legal decisions.

The platform is intended to improve access to legal awareness, not replace professional legal advice.

---

## ❤️ Our Vision

We believe that understanding the law should not be limited to people who have the resources, expertise or background to interpret complicated legal documents.

NyayaSetu AI is our attempt to make legal information easier to access, understand and navigate.

**Complex Laws. Clear Rights. Confident Decisions.**

*Built with curiosity, collaboration and a vision for more accessible legal awareness.*

**Team Code Coven | Hackathon Round 2**

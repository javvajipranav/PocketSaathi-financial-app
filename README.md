# PocketSaathi 2.0

**Understand Money. Manage Money. Grow Financially.**

PocketSaathi 2.0 is a beginner-friendly, personalized Indian financial literacy platform built with **React, TypeScript, Vite, Express, Firebase Authentication, Firestore, and Gemini AI**.

## Key Features

- **10 Learning Modules & 95 Practical Lessons** covering banking, UPI safety, budgeting, credit scores, loans, investing, mutual funds, insurance, taxes, retirement, and fraud defense.
- **50-Question Adaptive Assessment & 11 Quiz Packs** with explanations and module-level scoring.
- **16 Dedicated Financial Calculators** (Budget 50/30/20, Savings Goal, Simple Interest, Compound Interest, SIP, EMI, Loan Eligibility, FD, RD, PPF, Retirement, Income Tax Comparator, Inflation, Currency Converter, Take-Home Salary Estimator, and Net Worth).
- **Money Life Simulator & Financial Labs** including 12 Financial Games, Scam Detective, Financial City, Challenge Arena, Budget Lab, Investment Playground, Future Life Planner, Certificates, Monthly Report, and Leaderboard.
- **PocketSaathi AI Chatbot** with server-side Gemini integration, SSE streaming, context-aware answers, voice input/TTS, and strict Firebase token verification.
- **Multilingual Support** for **English (`en`)**, **Hindi (`hi`)**, **Tamil (`ta`)**, and **Telugu (`te`)**.
- **22 Built-in FAQs** plus admin-managed custom FAQs and lesson publish controls.

## Prerequisites

- **Node.js** 20+ (tested on Node 26)
- **npm** 10+
- Optional: A **Gemini API key** (for live AI chatbot & dynamic translation)
- Optional: A **Firebase project** with Authentication (Google & Email/Password) and Firestore enabled

## Quick Start (Local Development)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables:
   Copy `.env.example` to `.env` (or `.env.local` for local tooling; note `server.ts` loads `.env` via `dotenv/config`):
   ```env
   GEMINI_API_KEY="your_gemini_api_key"
   GEMINI_MODEL="gemini-2.5-flash"
   APP_URL="http://localhost:3000"
   ADMIN_EMAIL="your-verified-admin@example.com"
   PORT=3000
   ```
   > **Security:** Never commit `.env` or expose `GEMINI_API_KEY` in frontend code or `VITE_*` variables.
3. Run the development server (Express API + Vite middleware):
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

## Production Build & Start

1. Build the frontend (`dist/`) and bundle the production server (`server.js`):
   ```bash
   npm run build
   ```
2. Start the production server (serves both `dist/` SPA and `/api/*` endpoints):
   ```bash
   NODE_ENV=production npm start
   ```
   On Windows PowerShell:
   ```powershell
   $env:NODE_ENV="production"; npm start
   ```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Runs `tsx server.ts` with Vite dev middleware |
| `npm run build` | Builds frontend (`dist/`) and compiles `server.ts` to `server.js` via `esbuild` |
| `npm start` | Runs compiled production server (`node server.js`) |
| `npm run lint` | Type-checks with `tsc --noEmit` |
| `npm test` | Runs automated unit tests for financial formulas |
| `npm run check:i18n` | Checks translation key completeness across `en`, `hi`, `ta`, `te` |
| `npm run clean` | Cross-platform removal of `dist/` and `server.js` (Windows PowerShell compatible) |

## Firebase Setup Notes

- Update `firebase-applet-config.json` with your Firebase web app config if pointing to a different Firebase project.
- Deploy `firestore.rules` to your Firestore database.
- Ensure required composite indexes exist for ordered user queries (`ownerId ASC`, `createdAt ASC/DESC`) if using strict Firestore `orderBy` queries.
- In Firebase Console → Authentication → Settings → Authorized domains, add your production and local domains.

## Disclaimer

PocketSaathi 2.0 is an educational platform only. It does **not** provide personalized investment, tax, or legal advice, and it never asks for bank passwords, OTPs, UPI PINs, card CVVs, Aadhaar, or PAN. Always verify live rates and tax rules on official portals (RBI, SEBI, NPCI, Income Tax e-Filing, Cyber Crime 1930).

# PocketSaathi 2.0 (Phase 1)

**Understand Money. Manage Money. Grow Financially.**

PocketSaathi 2.0 is a static, frontend-only financial education and personalized learning platform built with **React**, **Vite**, **React Router**, **Recharts**, **Lucide React**, and **LocalStorage**.

It is designed for students, first-time banking users, rural communities, working professionals, families, small business owners, and beginner investors.

---

## Features Implemented in Phase 1

- **Complete 95-Feature Structure Across 10 Modules**: Every feature entry has a title, description, category, icon, dedicated route, learning status, and official reference links.
- **Discover Your Financial Knowledge Assessment**: 50 scenario-based questions (5 per module across all 10 modules) with instant feedback, simple explanations, progress tracking, skip option, and theme-wise scoring.
- **Personalized Learning Engine**: Calculates real theme-wise scores (`0–39%` Beginner, `40–59%` Developing, `60–79%` Good Progress, `80–100%` Strong Understanding) and generates tailored lesson and quiz recommendations from actual answers.
- **My PocketSaathi Dashboard**: Dynamic charts, empty state prior to assessment, strengths, topics needing improvement, completed lessons, saved bookmarks, quiz history, badges, LocalStorage persistence, and a reset data option.
- **10 Interactive Financial Calculators**: Monthly Budget, Savings Goal, Simple Interest, Compound Interest, SIP, EMI, Inflation, Currency Converter (clearly labeled illustrative rates), Salary & Take-Home Pay, and Net Worth — each with formulas, explanations, and dynamic charts.
- **Money Life Simulator**: Virtual monthly income allocator with 4 profiles (College Student, Working Professional, Family Household, Small Business Owner), live Recharts breakdown, and a sample surprise-expense scenario.
- **Reusable Quiz Engine**: Supports beginner, intermediate, and advanced scenario quizzes with instant feedback and score saving.
- **Ask PocketSaathi**: Honest offline FAQ & concept explainer assistant (no fake AI or live banking API claims).
- **Global Search**: Searches all 95 features, modules, calculators, quizzes, and common natural-language questions (e.g., *"What is UPI?"*, *"How can I pay electricity bills?"*).
- **Multilingual Foundation**: Translation framework supporting **English**, **Tamil**, **Telugu**, and **Hindi** for navigation, key UI labels, and onboarding.
- **Light & Dark Mode + Mobile Responsive Design**.

---

## Safety & Accuracy Notice

- This is a **static educational frontend**. There is **no backend, database, authentication, live bank API, live exchange-rate feed, or live AI service**.
- PocketSaathi **never** asks for bank passwords, OTPs, UPI PINs, or card CVVs, and never processes real payments.
- Sample values and currency rates are clearly marked as illustrative.
- Educational content is not personal financial advice. Official Indian reference sources include RBI, SEBI, NCFE, NPCI, Income Tax Department, GST Portal, and PMJDY.

---

## Running Locally

### Prerequisites
- Node.js 18+ and npm

### Commands

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

---

## Project Structure

```
src/
  components/       # Navbar, Footer, SearchBar, QuizEngine, charts, cards, etc.
  context/          # AppContext (LocalStorage state, theme, language)
  data/             # 95-feature catalog, 50 assessment Qs, quizzes, paths, FAQ, i18n
  pages/            # All routes including module hubs, dashboard, calculators, simulator
  styles/           # theme.css, global.css, responsive.css
  utils/            # scoring.js, recommendations.js, calculations.js, localStorage.js
  App.jsx
  main.jsx
```

## Phase 2 Roadmap
- Verified, in-depth educational lesson content across all 95 features.
- Complete multi-language translations for full lessons and quizzes.
- Expanded question banks and multi-month Money Life Simulator scenarios.

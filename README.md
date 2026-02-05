### Tahwul – Digital Transformation Dashboard (Assessment)

This repository contains the frontend implementation for the **Tahwul digital transformation assessment**.  
It focuses on translating provided UI/UX designs into clean, responsive React components with attention to layout, spacing, typography, and UI state.

---

### 1. Tech Stack

- **Framework**: React (functional components + hooks)
- **Build Tool**: Vite
- **Language**: TypeScript
- **Charts**: `recharts`
- **Icons**: `lucide-react`
- **Styling**: Utility-class based styling via CSS (no backend; all data is static / mocked in `constants.tsx`)

---

### 2. Project Structure (High Level)

- `index.html` – Vite entry HTML
- `index.tsx` – App bootstrap and React root
- `App.tsx` – High-level routing / layout
- `components/`
  - `Layout.tsx` – Shell layout (sidebar, header, base page container)
  - `Timeline.tsx` – Project timeline component
  - `StatCard.tsx` – Reusable statistic cards
  - `PerspectiveGrid.tsx` – Progress by perspectives grid
- `pages/`
  - `Dashboard.tsx` – Main dashboard screen
  - `ProjectDetails.tsx` – Strategic Planning / details screen
- `constants.tsx` – Static JSON-like data (timeline, statistics, perspectives, evidence, comments, activities)
- `types.ts` – Shared TypeScript types

---

### 3. Features Implemented (Per Assessment Brief)

- **Dashboard Screen**
  - **Project timeline** with progress bar and milestones
  - **Summary statistics cards** for key metrics
  - **Progress by perspectives** grid with percentages and status pills
  - **Charts / visual indicators** using `recharts`
  - **Recent activities and audit readiness widgets** using mocked data

- **Details Page (Strategic Planning Example)**
  - Header with **title, category, and progress indicator**
  - **Evidence summary cards** (total, in progress, under review, completed)
  - **Tabbed navigation** (e.g., Overview / Evidence)
  - Structured sections for **Objective, Requirements, Scope**, etc.
  - **Leaders / owners** section using static data

- **Additional Detail / Tracking Screen**
  - Sectioned layout matching the provided UI
  - Clear **status indicators, tags, and progress elements**
  - **Tables / structured lists** where appropriate
  - Supporting side panels and summary blocks for quick context

All data is currently mocked and lives in `constants.tsx`. No backend is required.

---

### 4. Getting Started

#### 4.1. Prerequisites

- **Node.js**: v18+ (recommended)
- **npm**: v9+ (comes with Node)

You can check your versions with:

```bash
node -v
npm -v
```

---

### 5. Installation

From the project root:

```bash
npm install
```

This installs React, Vite, TypeScript, `recharts`, `lucide-react`, and all dev tooling.

---

### 6. Running the App Locally

Start the Vite dev server:

```bash
npm run dev
```

Then open the printed local URL in your browser (typically `http://localhost:5173`).

The app will hot-reload as you edit files.

---

### 7. Building for Production

To create an optimized production build:

```bash
npm run build
```

This outputs static assets into the `dist/` folder.

To preview the production build locally:

```bash
npm run preview
```

---

### 8. Notes on Implementation & Code Quality

- **Modern React patterns**: all components are functional and use hooks where appropriate.
- **Component composition**: layout primitives (`Layout`, `StatCard`, `Timeline`, `PerspectiveGrid`, etc.) are reused across screens.
- **Responsiveness**: layouts use flexible grids and utility classes to remain usable on smaller screens (desktop-first, but mobile-friendly).
- **Visual fidelity**: spacing, alignment, and typography closely follow the provided designs; UI states (completed vs upcoming, statuses, tags) are represented clearly.

This project is intended as an **assessment artifact** demonstrating how the UI/UX designs from Tahwul can be translated into a maintainable, well-structured React codebase.

# DermaSense AI

A premium, Apple-inspired web experience for **AI-assisted skin screening**. Upload a
dermoscopic image and DermaSense walks through a full clinical-style analysis —
prediction, clinical risk, severity metrics, an explainable Grad-CAM view, and smart
recommendations.

> **Disclaimer:** This application is for AI-assisted screening and educational purposes
> only. It is **not** a substitute for professional medical diagnosis.

## Tech Stack

- **React 18 + Vite** — fast, modern frontend tooling
- **Tailwind CSS** — design system & theming
- **Framer Motion** — page transitions and micro-interactions
- **Lucide React** — icon set
- **React Router** — client-side routing

The AI layer currently runs on structured **mock data** shaped to match a future
**FastAPI + PyTorch** backend response, so the real model can be connected without any
UI changes.

## Getting Started

### Prerequisites

- **Node.js** 18+ (20+ recommended)
- **pnpm** (recommended) — `npm install -g pnpm`

### Installation

```bash
pnpm install
```

### Run the development server

```bash
pnpm dev
```

The app runs at `http://localhost:3000`.

### Production build

```bash
pnpm build     # outputs to dist/
pnpm preview   # preview the production build locally
```

> Using npm or yarn instead? Swap `pnpm` for `npm run` / `yarn`.

## Project Structure

```
src/
├── components/
│   ├── about/         # About-page icon tiles
│   ├── detection/     # Upload zone, image preview, analysis scanner
│   ├── layout/        # Page wrapper, navbar, footer
│   ├── results/       # Report cards (prediction, risk, severity, XAI, recommendation)
│   └── ui/            # Reusable primitives (Card, buttons, SectionTitle, ...)
├── lib/
│   ├── api.js         # Single backend integration point (mock → real FastAPI)
│   ├── mockData.js    # FastAPI-shaped mock response
│   ├── site.js        # Site metadata
│   └── cn.js          # className helper
├── pages/             # Home, Detection, Results, About
├── App.jsx            # Routes
└── main.jsx           # Entry point
```

## Connecting the real backend

All AI calls go through **`src/lib/api.js`**. The mock response in `src/lib/mockData.js`
mirrors the FastAPI `AnalyzeResponse` schema exactly:

```json
{
  "success": true,
  "request_id": "DS-2026-08-07-0421",
  "model": { "name": "DermaSense", "version": "v4.2", "architecture": "EfficientNet-B4 (CNN)" },
  "timestamp": "2026-08-07T10:24:00Z",
  "data": {
    "prediction": { "...": "..." },
    "risk": { "...": "..." },
    "severity": [ "..." ],
    "explainability": { "...": "..." },
    "recommendation": { "...": "..." }
  }
}
```

To go live, replace the body of `analyzeSkinImage` in `src/lib/api.js` with a real
`fetch` to your FastAPI endpoint (e.g. `POST /api/v1/analyze`). Because the returned
shape is identical, **no component code needs to change**.

## License

Provided as-is for demonstration and educational purposes.

## 🧠 Lira AI Panel

This project provides an **AI-assisted radiology panel** for visualizing model predictions and heatmaps.
It uses **React + TypeScript + Vite**, built with **Shadcn/UI**, **Lucide Icons**, and modular components for each disease response.

---

### 🚀 1. Project Setup

#### Prerequisites

* **Node.js** ≥ 18
* **pnpm** ≥ 8 (recommended)

#### Clone and install

```bash
cd lira-ai-panel
pnpm install
```

---

### 💻 2. Run the app

```bash
pnpm dev
```

Then open:
👉 `http://localhost:5173/`

---

### ⚙️ 3. Build for production

```bash
pnpm build
pnpm preview
```

---

### 🧩 4. Folder Structure

```
src/
├── components/
│   ├── AsyncAiComp.tsx          # Main orchestrator - handles state, prediction flow
│   ├── PredictionDisplayComp.tsx # Handles disease-wise accordion display
│   ├── HeatmapModal.tsx         # Displays the image overlay modal
│   ├── AbnormalResponse.tsx     # Response component for abnormal findings
│   ├── ...                      # Other condition-specific components
│   └── ui/                      # Shadcn UI components (dialog, button, tooltip, etc.)
│
├── utils/
│   └── formatPredictions.ts     # Normalizes API response shape for UI consumption
│
├── App.tsx
└── main.tsx
```

---

### 🔌 5. Integrating API Calls

All API-related logic is **handled via props** passed into `AsyncAiComp`.
You can connect your backend endpoints here.

#### In your parent container:

```tsx
<AsyncAiComp
  predictionData={predictionData}
  activeKey={activeStudyId}
  onRunPrediction={handleRunPrediction}
  onGenerateReport={handleGenerateReport}
  onFeedback={handleFeedback}
/>
```

#### Example integration:

```ts
async function handleRunPrediction(studyId: string) {
  // Replace this with your API call
  const res = await fetch(`/api/predict/${studyId}`);
  const data = await res.json();
  return data;
}
```

🧾 **Refer to the official API documentation** for the available endpoints, expected payloads, and authentication details.
The structure of the API response must match or be normalized by `formatPredictions()`.

---

### ⚒️ 6. Adding new components

If you add new disease modules or UI parts:

```bash
pnpm dlx shadcn@latest add <component-name>
```

For example:

```bash
pnpm dlx shadcn@latest add dialog
```

---

### 🧼 8. Common Issues

| Issue                                               | Fix                                                                  |
| --------------------------------------------------- | -------------------------------------------------------------------- |
| Heatmaps not visible                                | Dummy presigned URLs expire — use real API responses for valid links |
| “N/A” showing everywhere                            | Ensure your `formatPredictions()` matches API response structure     |

---
# PROJECT_SPEC.md - QuickChart CSV Visualizer

## 1. Project Overview
QuickChart is a professional-grade CSV visualization tool that allows users to quickly transform raw data into interactive, insightful charts. Designed with a "Professional-Functional" aesthetic, it prioritizes usability, speed, and clean data presentation.

## 2. Tech Stack
- **Framework**: [Vite](https://vitejs.dev/) + [React](https://reactjs.org/)
- **Language**: TypeScript (for type safety and better DX)
- **Styling**: Vanilla CSS (Custom properties for design tokens)
- **Parsing**: [PapaParse](https://www.papaparse.com/) (Robust CSV parsing)
- **Charts**: [Chart.js](https://www.chartjs.org/) with [react-chartjs-2](https://react-chartjs-2.js.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Testing**:
  - **Unit**: [Vitest](https://vitest.dev/)
  - **E2E**: [Playwright](https://playwright.dev/)

## 3. Design Tokens (Professional-Functional)
- **Primary Color**: `#0F172A` (Slate 900)
- **Accent Color**: `#3B82F6` (Blue 500)
- **Background**: `#F8FAFC` (Slate 50)
- **Surface**: `#FFFFFF`
- **Text**: `#1E293B` (Slate 800)
- **Subtle Text**: `#64748B` (Slate 500)
- **Border**: `#E2E8F0` (Slate 200)
- **Transitions**: `150ms cubic-bezier(0.4, 0, 0.2, 1)`

## 4. Roadmap
- [ ] Phase 1: Setup & Infrastructure (Vite, Vitest, Playwright)
- [ ] Phase 2: CSV Parsing Engine (PapaParse + Data Normalization)
- [ ] Phase 3: Core UI (Upload Zone, Data Preview)
- [ ] Phase 4: Visualization Engine (Chart.js integration, Auto-charting)
- [ ] Phase 5: Chart Controls (Type switching, Series toggling)
- [ ] Phase 6: Polish & Testing (Animations, E2E tests)
- [ ] Phase 7: Deployment & Documentation

## 5. Functional Requirements
- **Drag & Drop**: High-visibility drop zone with validation.
- **Smart Parsing**: Detect headers, types, and handle malformed CSVs.
- **Auto-Visualization**: Automatically pick suitable chart types based on data.
- **Interactive Controls**: Users can select X/Y axes and chart types.
- **Data Management**: List of uploaded datasets with ability to switch/delete.

## 6. Zero-Defect Policy
- Unit tests for CSV parsing logic (edge cases like empty files, large files, special characters).
- E2E tests for the happy path: Upload -> View Chart -> Change Type.
- E2E tests for error states: Invalid file format, parsing error.

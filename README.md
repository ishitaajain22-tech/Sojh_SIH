# React Dashboard Layout (EduDash-inspired)

This project reproduces the provided dashboard layout using React and CSS only (no chart libs). It uses Vite for a fast dev server.

## Run locally

1. Install dependencies

```bash
npm install
```

2. Start the dev server

```bash
npm run dev
```

3. Open the URL printed in the terminal.

## Structure

- `src/App.jsx` – Page shell and dashboard grid
- `src/components/Sidebar.jsx` – Left sidebar
- `src/components/Topbar.jsx` – Top search and actions
- `src/components/widgets/*` – Dashboard cards
- `src/styles/index.css` – Theme and layout styles

You can replace placeholder data in the widgets as needed or connect to real APIs.

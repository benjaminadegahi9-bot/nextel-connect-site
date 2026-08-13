# Nextel Connect recreation

This is a from-scratch React/Vite recreation based on the publicly visible layout and content of the Nextel Connect landing page.

## Run locally

Install Node.js 18+.

```bash
npm install
npm run dev
```

Then open the local address Vite gives you.

## Build for Vercel

```bash
npm run build
```

For Vercel, import this folder/repository. Vercel should detect Vite automatically.

## Easy edits

The two package prices and package text are near the top of `src/main.jsx` in the `packages` array.

The calculator values are controlled in the `App()` state:
- `calls`
- `duration`
- `rate`
- `plan`

The page is intentionally built without a backend. Sign-in, sign-up, withdrawals, eSIM activation, payments, and real account data are placeholders and need the owner's authorized backend/API if those features are required.

# Joyous Industries — Public Corporate Website

Production-ready public-facing corporate manufacturing website built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Hook Form, Zod, and Axios.

## Project Structure

- `frontend/` — Complete public-facing React/Vite application
- `frontend/src/config/companyConfig.ts` — Centralized editable configuration for company profile, contact info, metrics, certifications, partner logos, and environment integrations
- `frontend/src/services/api.ts` — Centralized Axios client with HTTP-only cookie credentials (`withCredentials: true`) and error normalization
- `API_INTEGRATION.md` — Backend NestJS endpoint specifications

## Commands

```bash
cd frontend
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

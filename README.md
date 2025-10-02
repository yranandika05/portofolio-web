# Yohanes Ranandika Kirana — Portfolio (React + FastAPI, Tailwind)

Light, minimal, recruiter‑friendly portfolio. Frontend is framework‑agnostic to ease a later Next.js App Router migration. Contact form wired to FastAPI `/api/contact` with Gmail SMTP (App Password), validation, and rate‑limiting.

## Tech Stack
- Frontend: React (CRA + craco), Tailwind, shadcn/ui, react-router
- Backend: FastAPI (0.110), SMTP over SSL (Gmail), in‑memory rate limit
- No database used for portfolio content (mocked JSON now; can be moved to `data/` in Next.js)

## Local Development
- Frontend
  - cd frontend
  - yarn install
  - Create `frontend/.env` with: `REACT_APP_BACKEND_URL=http://localhost:8001`
  - yarn start
- Backend
  - cd backend
  - python -m venv .venv && source .venv/bin/activate
  - pip install -r requirements.txt
  - Create `backend/.env` and add:
    - SMTP_HOST=smtp.gmail.com
    - SMTP_PORT=465
    - SMTP_USER=yohanesranandika@gmail.com
    - SMTP_PASS=<Gmail App Password>
    - CONTACT_TO=yohanesranandika@gmail.com
    - MONGO_URL, DB_NAME (not used by contact route but required by template)
  - uvicorn server:app --host 0.0.0.0 --port 8001 --reload

## API Contract
- POST /api/contact
  - body: { name (≤80), email, message (≤3000) }
  - 200 { ok, id }, 422 validation, 429 rate limit (5/min/IP), 503 not configured, 500 send fail
- Defined in `/app/contracts.md`

## Frontend Pages
- / (Hero, featured projects, CTAs)
- /about (summary + grouped skills)
- /projects (grid with filters) and /projects/:slug (case study)
- /experience (work, education, certs)
- /contact (working form; falls back to local save if backend not configured)
- /cv (download stub at `/public/cv/Yohanes_Ranandika_Kirana_CV.pdf`)

## Next.js Migration (planned)
- Move static content to `data/` TS files
- Recreate pages in `app/` router
- Port /api/contact to `app/api/contact/route.ts` (Nodemailer)
- Keep request/response the same for a drop‑in swap

## GitHub Push (run locally)
```bash
# In your local machine repo root
git init
git add .
git commit -m "feat: portfolio MVP (frontend + backend contact)"

git config user.name "Yohanes Ranandika Kirana"
git config user.email "yohanesranandika@gmail.com"

git branch -M main

git remote add origin https://github.com/yranandika05/portofolio-web
# If the remote has no commits:
git push -u origin main
# If the remote has an initial commit, pull with rebase and push:
# git pull --rebase origin main && git push -u origin main
```

## Deployment
- Current code runs anywhere (not tied to Vercel). For Vercel migration, port to Next.js first.

## Security
- Never commit `.env`. This repo includes a root `.gitignore` that ignores envs and build outputs.

## License
- MIT (update if you prefer a different license)

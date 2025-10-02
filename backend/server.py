from fastapi import FastAPI, APIRouter, Request, HTTPException, BackgroundTasks
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
import uuid
from datetime import datetime

# contact & download
import smtplib
import ssl
from email.message import EmailMessage
from starlette.concurrency import run_in_threadpool
from collections import deque, defaultdict
import time
import html
from starlette.responses import FileResponse
import zipfile
import tempfile

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

app = FastAPI()
api_router = APIRouter(prefix="/api")

# ---------- Models ----------
class ContactInput(BaseModel):
    name: str = Field(min_length=1, max_length=80)
    email: EmailStr
    message: str = Field(min_length=1, max_length=3000)

class ContactResponse(BaseModel):
    ok: bool
    id: str

# ---------- Rate limit: 5/min/IP ----------
RATE_LIMIT = 5
WINDOW_SECONDS = 60
_rate_store = defaultdict(deque)

def _check_rate_limit(ip: str):
    now = time.time()
    q = _rate_store[ip]
    while q and now - q[0] > WINDOW_SECONDS:
        q.popleft()
    if len(q) >= RATE_LIMIT:
        return False
    q.append(now)
    return True

# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "OK"}

@api_router.post("/contact", response_model=ContactResponse)
async def contact(input: ContactInput, request: Request):
    # Rate limiting
    fwd = request.headers.get("x-forwarded-for")
    ip = (fwd.split(",")[0].strip() if fwd else None) or (request.client.host if request.client else "unknown")
    if not _check_rate_limit(ip):
        raise HTTPException(status_code=429, detail="Too many requests. Please wait a minute and try again.")

    # Env configuration
    smtp_host = os.environ.get("SMTP_HOST", "smtp.gmail.com")
    smtp_port = int(os.environ.get("SMTP_PORT", "465"))
    smtp_user = os.environ.get("SMTP_USER")
    smtp_pass = os.environ.get("SMTP_PASS")
    contact_to = os.environ.get("CONTACT_TO", smtp_user or "")

    if not (smtp_host and smtp_port and smtp_user and smtp_pass and contact_to):
        raise HTTPException(status_code=503, detail="Email service not configured")

    message_id = str(uuid.uuid4())

    # Build email
    msg = EmailMessage()
    msg["Subject"] = f"Portfolio Contact — {input.name}"
    msg["From"] = smtp_user
    msg["To"] = contact_to
    msg["Reply-To"] = str(input.email)

    plain = (
        f"New portfolio contact\n\n"
        f"ID: {message_id}\n"
        f"Name: {input.name}\n"
        f"Email: {input.email}\n\n"
        f"Message:\n{input.message}\n"
    )
    msg.set_content(plain)

    safe_name = html.escape(input.name)
    safe_email = html.escape(str(input.email))
    safe_message = html.escape(input.message).replace("\n", "<br/>")
    html_body = f"""
    <html><body>
      <p><strong>New portfolio contact</strong></p>
      <p><strong>ID:</strong> {message_id}</p>
      <p><strong>Name:</strong> {safe_name}<br/>
         <strong>Email:</strong> {safe_email}
      </p>
      <p><strong>Message:</strong><br/>{safe_message}</p>
    </body></html>
    """
    msg.add_alternative(html_body, subtype="html")

    # Send via Gmail SMTP SSL in a threadpool
    def _send():
        context = ssl.create_default_context()
        with smtplib.SMTP_SSL(smtp_host, smtp_port, context=context, timeout=20) as server:
            server.login(smtp_user, smtp_pass)
            server.send_message(msg)

    try:
        await run_in_threadpool(_send)
    except Exception:
        logging.exception("Failed to send contact email")
        raise HTTPException(status_code=500, detail="Failed to send email")

    return ContactResponse(ok=True, id=message_id)

app.include_router(api_router)

# --- CORS: whitelist domainsmu (ganti <your-vercel-domain>) ---
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=[
        "http://localhost:3000",
        "https://<your-vercel-domain>.vercel.app",
        "https://<your-custom-domain-if-any>",
    ],
    allow_methods=["POST", "GET", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)

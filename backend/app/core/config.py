import logging
import os
import secrets
from pathlib import Path
from typing import List
from pydantic_settings import BaseSettings

_logger = logging.getLogger("linkmind.config")
_BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
_DEFAULT_DB_PATH = (_BACKEND_DIR / "linkmind.db").as_posix()

def _resolve_secret_key() -> str:
    env_key = os.getenv("SECRET_KEY", "").strip()
    env_mode = os.getenv("ENVIRONMENT", "development").lower()
    insecure_placeholders = {
        "",
        "replace-this-with-a-secure-random-secret-key",
        "linkmind-ai-insecure-dev-secret-key-change-in-prod-2026",
        "linkmind-production-secret-key-replace-in-env",
    }
    if env_key in insecure_placeholders:
        if env_mode == "production":
            raise RuntimeError(
                "SECRET_KEY environment variable must be set to a strong random value in production."
            )
        _logger.warning(
            "SECRET_KEY is not configured; using an ephemeral random key for this session."
        )
        return secrets.token_urlsafe(48)
    return env_key

class Settings(BaseSettings):
    PROJECT_NAME: str = "LinkMind AI"
    API_V1_STR: str = "/api/v1"
    ENVIRONMENT: str = os.getenv("ENVIRONMENT", "development")
    SECRET_KEY: str = _resolve_secret_key()
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    ALGORITHM: str = "HS256"
    ALLOW_DEMO_FALLBACK: bool = os.getenv("ALLOW_DEMO_FALLBACK", "false").lower() == "true"
    CORS_ORIGINS: str = os.getenv(
        "CORS_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000,http://localhost:8000",
    )
    
    # Dual database support: SQLite default (anchored to backend dir), PostgreSQL if specified
    DATABASE_URL: str = os.getenv("DATABASE_URL", f"sqlite:///{_DEFAULT_DB_PATH}")
    
    # AI configuration
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    AI_PROVIDER: str = os.getenv("AI_PROVIDER", "auto") # auto, gemini, openai, heuristic
    
    # Upload and limits
    UPLOAD_DIR: str = os.getenv("UPLOAD_DIR", "./data/uploads")
    MAX_UPLOAD_SIZE: int = 15 * 1024 * 1024  # 15 MB
    ALLOWED_EXTENSIONS: List[str] = [".pdf", ".docx", ".txt", ".md"]
    REQUEST_TIMEOUT_SECONDS: int = 15
    MAX_SCRAPE_BYTES: int = 5 * 1024 * 1024  # 5 MB
    
    class Config:
        case_sensitive = True
        env_file = ".env"

settings = Settings()

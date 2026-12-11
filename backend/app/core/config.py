from typing import List
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # App Settings
    ENVIRONMENT: str = "development"
    PROJECT_NAME: str = "HmongEdu API"
    VERSION: str = "0.1.0"
    API_V1_STR: str = "/api"

    # CORS Settings
    BACKEND_CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:3001", "*"]

    # Database Settings
    DATABASE_URL: str = "postgresql://postgres:postgres@localhost:5432/hmongedu"

    # AI Service Settings
    GEMINI_API_KEY: str = ""

    # Audio & Cloud Storage Settings
    GOOGLE_APPLICATION_CREDENTIALS: str = "gcp-credentials.json"
    STORAGE_BUCKET: str = "hmongedu-audio-bucket"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )


settings = Settings()

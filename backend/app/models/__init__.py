from app.core.database import Base
from app.models.identity import User, UserProfile, Role, UserRole
from app.models.subscription import Plan, PlanEntitlement, Subscription, UsageRecord
from app.models.reading import Paragraph, Sentence, SentenceWord, SentencePhrase
from app.models.audio import AudioFile

# Ensure all models are imported here for Alembic
__all__ = [
    "Base",
    "User",
    "UserProfile",
    "Role",
    "UserRole",
    "Plan",
    "PlanEntitlement",
    "Subscription",
    "UsageRecord",
    "Paragraph",
    "Sentence",
    "SentenceWord",
    "SentencePhrase",
    "AudioFile",
]

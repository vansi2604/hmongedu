from datetime import datetime
from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Float
from sqlalchemy.orm import relationship
from app.core.database import Base


class AudioFile(Base):
    __tablename__ = "audio_files"

    id = Column(Integer, primary_key=True, index=True)
    # entity_type can be 'sentence', 'word', etc.
    entity_type = Column(String(50), nullable=False, default="sentence")
    entity_id = Column(Integer, ForeignKey("reading_sentences.id", ondelete="CASCADE"), nullable=True)
    
    storage_url = Column(String(1024), nullable=False)
    duration = Column(Float, nullable=True)
    voice_name = Column(String(100), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    sentence = relationship("Sentence", back_populates="audio")

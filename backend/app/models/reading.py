import enum
from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, ForeignKey, DateTime, Enum, Float
from sqlalchemy.orm import relationship
from app.core.database import Base


class ParagraphStatus(str, enum.Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"


class Paragraph(Base):
    __tablename__ = "reading_paragraphs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=True)  # Set to nullable for MVP
    title = Column(String(255), nullable=True)
    original_text = Column(Text, nullable=False)
    translated_text = Column(Text, nullable=True)
    level = Column(String(50), nullable=True)
    status = Column(Enum(ParagraphStatus), default=ParagraphStatus.PENDING)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    sentences = relationship("Sentence", back_populates="paragraph", cascade="all, delete-orphan")


class Sentence(Base):
    __tablename__ = "reading_sentences"

    id = Column(Integer, primary_key=True, index=True)
    paragraph_id = Column(Integer, ForeignKey("reading_paragraphs.id", ondelete="CASCADE"))
    sentence_order = Column(Integer, nullable=False)
    text = Column(Text, nullable=False)
    translation = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    paragraph = relationship("Paragraph", back_populates="sentences")
    words = relationship("SentenceWord", back_populates="sentence", cascade="all, delete-orphan")
    phrases = relationship("SentencePhrase", back_populates="sentence", cascade="all, delete-orphan")
    audio = relationship("AudioFile", back_populates="sentence", uselist=False, cascade="all, delete-orphan")


class SentenceWord(Base):
    __tablename__ = "sentence_words"

    id = Column(Integer, primary_key=True, index=True)
    sentence_id = Column(Integer, ForeignKey("reading_sentences.id", ondelete="CASCADE"))
    word = Column(String(255), nullable=False)
    lemma = Column(String(255), nullable=True)
    translation = Column(String(255), nullable=True)
    part_of_speech = Column(String(100), nullable=True)
    pronunciation = Column(String(255), nullable=True)
    word_order = Column(Integer, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    sentence = relationship("Sentence", back_populates="words")


class SentencePhrase(Base):
    __tablename__ = "sentence_phrases"

    id = Column(Integer, primary_key=True, index=True)
    sentence_id = Column(Integer, ForeignKey("reading_sentences.id", ondelete="CASCADE"))
    phrase = Column(String(255), nullable=False)
    translation = Column(String(255), nullable=True)
    phrase_type = Column(String(100), nullable=True)
    start_position = Column(Integer, nullable=True)
    end_position = Column(Integer, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    sentence = relationship("Sentence", back_populates="phrases")

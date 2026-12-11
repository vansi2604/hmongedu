from typing import List, Optional
from datetime import datetime
from pydantic import BaseModel, ConfigDict
from app.models.reading import ParagraphStatus


# --- Shared Base Schemas ---

class AudioResponse(BaseModel):
    storage_url: str
    duration: Optional[float] = None
    voice_name: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


class WordSchema(BaseModel):
    word: str
    lemma: Optional[str] = None
    translation: Optional[str] = None
    part_of_speech: Optional[str] = None
    pronunciation: Optional[str] = None
    word_order: int

    model_config = ConfigDict(from_attributes=True)


class PhraseSchema(BaseModel):
    phrase: str
    translation: Optional[str] = None
    phrase_type: Optional[str] = None
    start_position: Optional[int] = None
    end_position: Optional[int] = None

    model_config = ConfigDict(from_attributes=True)


class SentenceResponse(BaseModel):
    id: int
    sentence_order: int
    text: str
    translation: Optional[str] = None
    words: List[WordSchema] = []
    phrases: List[PhraseSchema] = []
    audio: Optional[AudioResponse] = None

    model_config = ConfigDict(from_attributes=True)


class ParagraphResponse(BaseModel):
    id: int
    title: Optional[str] = None
    original_text: str
    translated_text: Optional[str] = None
    status: ParagraphStatus
    created_at: datetime
    sentences: List[SentenceResponse] = []

    model_config = ConfigDict(from_attributes=True)


# --- Input Schemas ---

class ParagraphCreate(BaseModel):
    text: str
    title: Optional[str] = None


# --- AI Structured Output Schemas ---
# These are used to guide and validate the LLM response

class AIWord(BaseModel):
    text: str
    lemma: str
    translation: str
    part_of_speech: str
    word_order: int


class AIPhrase(BaseModel):
    text: str
    translation: str
    type: str  # noun_phrase, verb_phrase, phrasal_verb, idiom, etc.


class AISentence(BaseModel):
    order: int
    text: str
    translation: str
    words: List[AIWord]
    phrases: List[AIPhrase]


class AIAnalysisResult(BaseModel):
    sentences: List[AISentence]

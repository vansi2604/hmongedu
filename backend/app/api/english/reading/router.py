from typing import List
from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy import and_
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.api.auth import get_current_user
from app.models.identity import User
from app.models.reading import Paragraph, Sentence, SentenceWord, SentencePhrase, ParagraphStatus
from app.models.audio import AudioFile
from app.schemas.reading import ParagraphCreate, ParagraphResponse
from app.services.ai.gemini import gemini_agent
from app.services.audio.tts import audio_service
from app.services.quota.quota_service import quota_service

router = APIRouter(prefix="/paragraphs", tags=["English Reading"])


async def process_paragraph_task(paragraph_id: int, user_id: int, db: Session):
    """
    Background task to process a paragraph using AI and TTS.
    """
    paragraph = db.query(Paragraph).filter(Paragraph.id == paragraph_id).first()
    if not paragraph:
        return

    try:
        paragraph.status = ParagraphStatus.PROCESSING
        db.commit()

        # 1. Call AI Agent
        analysis = await gemini_agent.analyze_paragraph(paragraph.original_text)
        if not analysis:
            raise Exception("AI analysis failed or returned empty results")

        # 2. Track AI Token Usage (Mock amount for now)
        quota_service.track_usage(db, user_id, "ai_tokens", 1000)

        for ai_sent in analysis.sentences:
            db_sent = Sentence(
                paragraph_id=paragraph.id,
                sentence_order=ai_sent.order,
                text=ai_sent.text,
                translation=ai_sent.translation
            )
            db.add(db_sent)
            db.flush()

            # Save Words & Phrases
            for ai_word in ai_sent.words:
                db_word = SentenceWord(
                    sentence_id=db_sent.id,
                    word=ai_word.text,
                    lemma=ai_word.lemma,
                    translation=ai_word.translation,
                    part_of_speech=ai_word.part_of_speech,
                    word_order=ai_word.word_order
                )
                db.add(db_word)

            for ai_phrase in ai_sent.phrases:
                db_phrase = SentencePhrase(
                    sentence_id=db_sent.id,
                    phrase=ai_phrase.text,
                    translation=ai_phrase.translation,
                    phrase_type=ai_phrase.type
                )
                db.add(db_phrase)

            # 3. Generate TTS & Track Usage
            audio_url = await audio_service.generate_sentence_audio(db_sent.id, db_sent.text)
            if audio_url:
                db_audio = AudioFile(
                    entity_type="sentence",
                    entity_id=db_sent.id,
                    storage_url=audio_url
                )
                db.add(db_audio)
                # Track TTS character usage
                quota_service.track_usage(db, user_id, "tts_characters", len(db_sent.text))

        # 4. Track Paragraph Usage
        quota_service.track_usage(db, user_id, "reading_paragraphs", 1)

        paragraph.status = ParagraphStatus.COMPLETED
        db.commit()

    except Exception as e:
        db.rollback()
        paragraph.status = ParagraphStatus.FAILED
        db.commit()
        print(f"Error processing paragraph {paragraph_id}: {str(e)}")


@router.post("/", response_model=ParagraphResponse)
async def create_paragraph(
    payload: ParagraphCreate, 
    background_tasks: BackgroundTasks,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Submit an English paragraph for processing. Requires quota check.
    """
    # 1. Check Quota
    is_allowed, msg = quota_service.check_quota(db, current_user.id, "reading_paragraphs")
    if not is_allowed:
        raise HTTPException(status_code=403, detail=msg)

    # 2. Create Record
    db_paragraph = Paragraph(
        user_id=current_user.id,
        original_text=payload.text,
        title=payload.title or "Untitled Paragraph",
        status=ParagraphStatus.PENDING
    )
    db.add(db_paragraph)
    db.commit()
    db.refresh(db_paragraph)

    # 3. Start background processing
    background_tasks.add_task(process_paragraph_task, db_paragraph.id, current_user.id, db)

    return db_paragraph


@router.get("/", response_model=List[ParagraphResponse])
def list_paragraphs(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db), 
    skip: int = 0, 
    limit: int = 10
):
    """
    List paragraphs belonging to the current user.
    """
    return db.query(Paragraph).filter(Paragraph.user_id == current_user.id).offset(skip).limit(limit).all()


@router.get("/{paragraph_id}", response_model=ParagraphResponse)
def get_paragraph(
    paragraph_id: int, 
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get detailed information about a processed paragraph.
    Only allows access if the paragraph belongs to the current user.
    """
    paragraph = db.query(Paragraph).filter(
        and_(
            Paragraph.id == paragraph_id,
            Paragraph.user_id == current_user.id
        )
    ).first()
    if not paragraph:
        raise HTTPException(status_code=404, detail="Paragraph not found")
    return paragraph

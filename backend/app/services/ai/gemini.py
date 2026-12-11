import json
import logging
from typing import Optional
import httpx
from app.core.config import settings
from app.schemas.reading import AIAnalysisResult

logger = logging.getLogger(__name__)

class GeminiAgent:
    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY
        self.base_url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent"
        self.system_instruction = (
            "You are an expert English teacher and linguistic analyst for HmongEdu. "
            "Your task is to analyze an English paragraph and provide a structured JSON output. "
            "For each sentence, you must provide:\n"
            "1. Context-aware translation into Vietnamese.\n"
            "2. Word-level analysis for important words (lemma, part of speech, contextual translation).\n"
            "3. Phrase-level analysis for meaningful phrases (noun phrases, phrasal verbs, idioms).\n\n"
            "CRITICAL: The translation must be context-aware, not literal. "
            "If a word or phrase has a specific meaning in the sentence, use that meaning.\n"
            "Output MUST be a valid JSON object matching the following schema structure:\n"
            "{\n"
            "  \"sentences\": [\n"
            "    {\n"
            "      \"order\": 1,\n"
            "      \"text\": \"original sentence\",\n"
            "      \"translation\": \"contextual vietnamese translation\",\n"
            "      \"words\": [\n"
            "        { \"text\": \"word\", \"lemma\": \"base form\", \"translation\": \"vietnamese\", \"part_of_speech\": \"pos\", \"word_order\": 1 }\n"
            "      ],\n"
            "      \"phrases\": [\n"
            "        { \"text\": \"phrase\", \"translation\": \"vietnamese\", \"type\": \"type\" }\n"
            "      ]\n"
            "    }\n"
            "  ]\n"
            "}"
        )

    async def analyze_paragraph(self, text: str) -> Optional[AIAnalysisResult]:
        if not self.api_key:
            logger.warning("GEMINI_API_KEY is not set. AI analysis will be skipped.")
            return None

        prompt = f"Analyze the following English paragraph:\n\n{text}"

        payload = {
            "contents": [
                {
                    "parts": [
                        {"text": f"{self.system_instruction}\n\n{prompt}"}
                    ]
                }
            ],
            "generationConfig": {
                "response_mime_type": "application/json",
            }
        }

        try:
            async with httpx.AsyncClient(timeout=60.0) as client:
                response = await client.post(
                    f"{self.base_url}?key={self.api_key}",
                    json=payload
                )
                response.raise_for_status()
                data = response.json()
                
                # Extract JSON string from Gemini response
                content_text = data['candidates'][0]['content']['parts'][0]['text']
                # Parse the JSON string into Pydantic model for validation
                analysis_data = json.loads(content_text)
                return AIAnalysisResult.model_validate(analysis_data)

        except Exception as e:
            logger.error(f"Error calling Gemini API: {str(e)}")
            return None

gemini_agent = GeminiAgent()

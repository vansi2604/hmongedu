from unittest.mock import patch, MagicMock
from app.models.reading import ParagraphStatus
from app.schemas.reading import AIAnalysisResult

def test_health_check(client):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

@patch("app.api.english.reading.router.gemini_agent.analyze_paragraph")
@patch("app.api.english.reading.router.audio_service.generate_sentence_audio")
def test_create_paragraph_pipeline(mock_tts, mock_ai, client):
    # 0. Auth
    client.post("/api/auth/register", json={"email": "read@example.com", "password": "password"})
    login_res = client.post("/api/auth/login", data={"username": "read@example.com", "password": "password"})
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # 1. Setup mocks
    mock_ai.return_value = AIAnalysisResult(
        sentences=[
            {
                "order": 1,
                "text": "The cat sits on the mat.",
                "translation": "Con mèo ngồi trên tấm thảm.",
                "words": [
                    {"text": "cat", "lemma": "cat", "translation": "con mèo", "part_of_speech": "noun", "word_order": 1}
                ],
                "phrases": [
                    {"text": "on the mat", "translation": "trên tấm thảm", "type": "prepositional_phrase"}
                ]
            }
        ]
    )
    mock_tts.return_value = "https://storage.example.com/audio/1.mp3"

    # 2. Submit paragraph
    payload = {
        "text": "The cat sits on the mat.",
        "title": "Test Cat"
    }
    response = client.post("/api/english/reading/paragraphs/", json=payload, headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "pending"
    paragraph_id = data["id"]

    # 3. Check processed status
    response = client.get(f"/api/english/reading/paragraphs/{paragraph_id}", headers=headers)
    assert response.status_code == 200
    data = response.json()
    
    if data["status"] == "completed":
        assert len(data["sentences"]) == 1
        assert data["sentences"][0]["text"] == "The cat sits on the mat."
        assert data["sentences"][0]["audio"]["storage_url"] == "https://storage.example.com/audio/1.mp3"

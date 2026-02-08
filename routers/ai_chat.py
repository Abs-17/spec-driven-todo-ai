from fastapi import APIRouter
from app.ai.schemas.chat import AIChatRequest, AIChatResponse
from app.services.ai_chat_service import chat_with_ai

router = APIRouter(
    prefix="/ai",
    tags=["AI Chat"]
)


@router.post("/chat", response_model=AIChatResponse)
def chat_ai(data: AIChatRequest):
    return chat_with_ai(data)

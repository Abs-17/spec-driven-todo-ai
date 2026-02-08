from app.ai.engine import run_llm
from app.ai.schemas.chat import AIChatRequest, AIChatResponse


def chat_with_ai(data: AIChatRequest) -> AIChatResponse:
    """
    Takes user prompt and returns AI reply
    """

    result = run_llm(data.prompt)

    return AIChatResponse(
        reply=result.reply  # OR result.text (jo bhi tumne define kiya hai)
    )

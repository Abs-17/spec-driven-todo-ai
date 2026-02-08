import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL = "llama3.2:1b"


class AIResult:
    def __init__(self, reply: str, title: str | None = None, description: str | None = None):
        self.reply = reply
        self.title = title
        self.description = description


def run_llm(prompt: str) -> AIResult:
    payload = {
        "model": MODEL,
        "prompt": prompt,
        "stream": False,
    }

    response = requests.post(
        OLLAMA_URL,
        json=payload,
        timeout=180,
    )

    response.raise_for_status()
    data = response.json()

    text = data.get("response", "").strip()
    if not text:
        raise ValueError("Empty LLM response")

    lines = text.split("\n")

    title = lines[0][:80]
    description = "\n".join(lines[1:]).strip() or text

    return AIResult(
        reply=text,
        title=title,
        description=description,
    )

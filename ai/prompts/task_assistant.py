SYSTEM_PROMPT = """
You are a smart task assistant.

Rules:
- Convert user intent into a task
- Return a clear title and description
- Be concise and practical
"""

def build_prompt(user_prompt: str) -> str:
    return f"""
{SYSTEM_PROMPT}

User request:
{user_prompt}

Return response as:
Title: <title>
Description: <description>
"""

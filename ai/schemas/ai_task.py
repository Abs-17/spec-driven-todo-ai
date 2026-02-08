from pydantic import BaseModel
from typing import List

class AITaskContext(BaseModel):
    id: int
    title: str
    description: str | None
    completed: bool

class AIChatRequest(BaseModel):
    message: str
    tasks: List[AITaskContext]

class AIChatResponse(BaseModel):
    reply: str

class AITaskRequest(BaseModel):
    prompt: str
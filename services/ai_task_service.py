from sqlalchemy.orm import Session

from app.ai.engine import run_llm
from app.ai.schemas import AITaskRequest
from app.schemas.task import TaskCreate
from app.services.task_service import create_task

def create_task_from_ai(db: Session, ai_input: AITaskRequest):
    ai_result = run_llm(ai_input.prompt)

    task = TaskCreate(
            title=ai_result.title,
            description=ai_result.description
       )


    return create_task(db, task)

from fastapi import APIRouter, Depends, HTTPException
from fastapi import Depends
from sqlalchemy.orm import Session
from app.ai.schemas import AITaskRequest
from app.services.ai_task_service import create_task_from_ai
from app.core.database import get_db
from app.schemas.task import TaskCreate, TaskResponse
from app.services.task_service import (
    get_all_tasks,
    create_task,
    get_task_by_id,
    update_task,
    delete_task
)


router = APIRouter()


@router.post("/tasks", response_model=TaskResponse)
def add_task(task: TaskCreate, db: Session = Depends(get_db)):
    return create_task(db, task)

# 🤖 AI-based task creation (NEW)
@router.post("/tasks/ai-create", response_model=TaskResponse)
def add_task_ai(
    data: AITaskRequest,
    db: Session = Depends(get_db)
):
    return create_task_from_ai(db, data)


@router.get("/tasks", response_model=list[TaskResponse])
def read_tasks(db: Session = Depends(get_db)):
    return get_all_tasks(db)



@router.get("/tasks/{task_id}", response_model=TaskResponse)
def read_task(task_id: int, db: Session = Depends(get_db)):
    task = get_task_by_id(db, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task



@router.put("/tasks/{task_id}", response_model=TaskResponse)
def edit_task(task_id: int, task: TaskCreate, db: Session = Depends(get_db)):
    updated = update_task(db, task_id, task)
    if not updated:
        raise HTTPException(status_code=404, detail="Task not found")
    return updated



@router.delete("/tasks/{task_id}")
def remove_task(task_id: int, db: Session = Depends(get_db)):
    deleted = delete_task(db, task_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Task not found")
    return {"message": "Task deleted"}


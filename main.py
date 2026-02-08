from fastapi import FastAPI
from app.routers.tasks import router as tasks_router
from app.routers import tasks
from app.routers.ai_chat import router as ai_chat_router


app = FastAPI()

# app.include_router(tasks_router)
app.include_router(ai_chat_router)

@app.get("/")
def root():
    return {"message": "Todo API running"}

from fastapi import APIRouter
from pydantic import BaseModel
from app.services.llm_service import get_chat_response

router = APIRouter()

class ChatRequest(BaseModel):
    message: str
    history: list[dict] = []

class ChatResponse(BaseModel):
    reply: str

@router.post("/chat", response_model=ChatResponse)   
async def chat(request: ChatRequest):
    reply = await get_chat_response(request.message, request.history)
    return ChatResponse(reply=reply)
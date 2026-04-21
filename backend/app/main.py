from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import chat

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)

#Register routes
app.include_router(
    chat.router,
    prefix='/api'
)

@app.get("/")
def health_check():
    return {"status": "API is running"}
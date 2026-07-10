from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from chatbot import chatbot

app = FastAPI(title="Smart FAQ Chatbot")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Question(BaseModel):
    question: str


@app.get("/")
def home():
    return {
        "message": "Smart FAQ Chatbot API is Running!"
    }


@app.post("/chat")
def chat(data: Question):
    response = chatbot.get_response(data.question)
    return response
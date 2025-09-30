# app/router.py

from fastapi import APIRouter, HTTPException, UploadFile, File
from pydantic import BaseModel
from supabase.client import create_client, Client
from typing import List, Any

from . import config
from . import chatbot
from . import model_handler

# --- Initialize Router and Clients ---
api_router = APIRouter()
supabase: Client = create_client(config.SUPABASE_URL, config.SUPABASE_KEY)

# --- Pydantic Models for Request Bodies ---
class UserCredentials(BaseModel):
    email: str
    password: str

class ChatRequest(BaseModel):
    message: str
    # OPTIONAL: Add a history field for potential future use by the frontend.
    # The new ConversationChain manages history on its own, so this isn't strictly
    # needed for the backend logic right now, but it's good practice.
    history: List[Any] = []

# --- Authentication Endpoints ---
@api_router.post("/signup", tags=["Authentication"])
async def signup(credentials: UserCredentials):
    try:
        res = supabase.auth.sign_up({
            "email": credentials.email,
            "password": credentials.password,
        })
        return {"message": "User created successfully. Please check your email for verification.", "data": res}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@api_router.post("/login", tags=["Authentication"])
async def login(credentials: UserCredentials):
    try:
        res = supabase.auth.sign_in_with_password({
            "email": credentials.email,
            "password": credentials.password,
        })
        return {"message": "Login successful", "data": res}
    except Exception as e:
        raise HTTPException(status_code=401, detail="Invalid login credentials")

# --- Chatbot Endpoints ---
@api_router.post("/chat/message", tags=["Chatbot"])
async def chat_with_bot(request: ChatRequest):
    if not request.message:
        raise HTTPException(status_code=400, detail="Message cannot be empty.")
    try:
        # The call to get_chatbot_response is simple because the chain now handles its own memory.
        # We only need to pass the new message.
        response = chatbot.get_chatbot_response(request.message)
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error with AI service: {e}")

@api_router.post("/chat/upload", tags=["Chatbot"])
async def upload_and_predict(image: UploadFile = File(...)):
    if not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File provided is not an image.")

    try:
        image_bytes = await image.read()
        prediction_result = model_handler.predict_from_image(image_bytes)
        return {"filename": image.filename, "prediction": prediction_result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing image: {e}")
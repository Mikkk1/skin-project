# main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# This is the new import
from app import router

# Initialize the FastAPI app object
app = FastAPI(
    title="Skin Cancer Detection API",
    description="The backend for the skin cancer detection chatbot.",
    version="0.1.0"
)

# Add CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# A simple root endpoint
@app.get("/", tags=["Root"])
async def read_root():
    """A simple endpoint to confirm the server is running."""
    return {"status": "ok", "message": "Welcome to the Skin Cancer Detection API!"}

# --- Include your API router ---
# This line makes all your endpoints from app/router.py available
app.include_router(router.api_router, prefix="/api")
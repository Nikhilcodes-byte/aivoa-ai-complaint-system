from fastapi import FastAPI
from app.api.upload import router as upload_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AIVOA Complaint Management API",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Register API routes
app.include_router(upload_router, prefix="/api")


@app.get("/")
def root():
    return {
        "message": "Welcome to AIVOA AI Complaint Management System"
    }


@app.get("/health")
def health():
    return {
        "status": "running"
    }
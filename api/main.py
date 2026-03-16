from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers.notes import router as notes_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(notes_router)


@app.get("/health")
def health_check():
    return {"status": "healthy"}
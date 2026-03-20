from fastapi import FastAPI
from .database import engine
from . import models
from .routes import users,tasks
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allow all methods
    allow_headers=["*"],  # Allow all headers
)

models.Base.metadata.create_all(bind=engine)

app.include_router(users.router)
app.include_router(tasks.router)

@app.get("/")
def home():
    return {"message": "Todo App API Running"}
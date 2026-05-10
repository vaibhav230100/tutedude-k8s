from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.env import router as env_router
from routes.names import router as names_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(env_router)
app.include_router(names_router)
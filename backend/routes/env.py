from fastapi import APIRouter
import os

router = APIRouter()

@router.get("/env")
def get_env():
    return dict(os.environ)
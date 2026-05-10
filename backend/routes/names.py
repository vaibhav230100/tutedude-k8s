from fastapi import APIRouter
from pymongo import MongoClient
from models.name import Name
import os
from dotenv import load_dotenv

load_dotenv()

mongo_uri = os.getenv('MONGO_URI', 'mongodb://admin:password@localhost:27017/namesdb?authSource=admin')
client = MongoClient(mongo_uri)
db = client.namesdb
collection = db.names

router = APIRouter()

@router.post("/add-name")
def add_name(name: Name):
    result = collection.insert_one(name.dict())
    return {"id": str(result.inserted_id)}

@router.get("/names")
def get_names():
    names = []
    for name in collection.find():
        names.append({"id": str(name["_id"]), "name": name["name"]})
    return names
import os
#from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

load_dotenv(dotenv_path = ".env")
database_url = os.getenv("DATABASE_URL")
engine = create_engine(database_url)


#load_dotenv(Path(__file__).resolve().parents[1] / ".env")
#engine = create_engine(os.environ["DATABASE_URL"])

SessionLocal = sessionmaker(
    autoflush = False,
    autocommit = False,
    bind = engine
)

Base = declarative_base()

def obtener_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


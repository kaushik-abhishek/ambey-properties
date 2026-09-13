from sqlalchemy import text
from app.database import engine

def add_columns():
    with engine.begin() as conn:
        try:
            conn.execute(text("ALTER TABLE projects ADD COLUMN key_highlights TEXT;"))
            print("Added key_highlights column to projects")
        except Exception as e:
            print("key_highlights col might exist:", e)

if __name__ == "__main__":
    add_columns()

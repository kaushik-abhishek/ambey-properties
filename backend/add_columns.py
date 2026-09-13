from sqlalchemy import text
from app.database import engine

def add_columns():
    with engine.begin() as conn:
        try:
            conn.execute(text("ALTER TABLE properties ADD COLUMN facing VARCHAR;"))
            print("Added facing column")
        except Exception as e:
            print("facing col might exist:", e)
        
        try:
            conn.execute(text("ALTER TABLE properties ADD COLUMN road_size VARCHAR;"))
            print("Added road_size column")
        except Exception as e:
            print("road_size col might exist:", e)
            
        try:
            conn.execute(text("ALTER TABLE properties ADD COLUMN key_highlights TEXT;"))
            print("Added key_highlights column")
        except Exception as e:
            print("key_highlights col might exist:", e)

if __name__ == "__main__":
    add_columns()

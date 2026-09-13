import sys
import os
sys.path.append(os.path.dirname(__file__))

from app.database import SessionLocal
from app.models import User
from app.auth import get_password_hash

def create_admin():
    db = SessionLocal()
    email = "admin@ambeyproperties.com"
    password = "password123"
    
    # Check if exists
    user = db.query(User).filter(User.email == email).first()
    if user:
        print("Admin user already exists.")
        return

    admin = User(
        name="Ambey Admin",
        email=email,
        password_hash=get_password_hash(password),
        role="admin"
    )
    db.add(admin)
    db.commit()
    print(f"Admin user created successfully! Email: {email}, Password: {password}")

if __name__ == "__main__":
    create_admin()

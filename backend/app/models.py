from sqlalchemy import Boolean, Column, Integer, String, Text, DateTime, Float, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid

from .database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    role = Column(String, default="admin")
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Property(Base):
    __tablename__ = "properties"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    slug = Column(String, unique=True, index=True)
    title = Column(String)
    property_type = Column(String) # Plot, Shop, Kothi
    location = Column(String)
    price = Column(Float)
    area = Column(String)
    facing = Column(String, nullable=True)
    road_size = Column(String, nullable=True)
    key_highlights = Column(Text, nullable=True)
    status = Column(String) # Available, Sold
    description = Column(Text)
    images = Column(String) # JSON string array of URLs
    is_published = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Project(Base):
    __tablename__ = "projects"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    slug = Column(String, unique=True, index=True)
    name = Column(String)
    location = Column(String)
    project_type = Column(String)
    status = Column(String)
    description = Column(Text)
    key_highlights = Column(Text, nullable=True)
    images = Column(String) # JSON string array
    is_published = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Lead(Base):
    __tablename__ = "leads"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String)
    phone = Column(String)
    email = Column(String)
    interest = Column(String)
    status = Column(String, default="New") # New, Contacted, Closed
    created_at = Column(DateTime, default=datetime.utcnow)

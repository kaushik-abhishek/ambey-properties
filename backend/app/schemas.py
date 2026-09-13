from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class PropertyBase(BaseModel):
    title: str
    slug: str
    property_type: str
    location: str
    price: float
    area: str
    facing: Optional[str] = None
    road_size: Optional[str] = None
    key_highlights: Optional[str] = None
    status: str
    description: str
    images: str # JSON array
    is_published: bool

class PropertyCreate(PropertyBase):
    pass

class PropertyUpdate(BaseModel):
    title: Optional[str] = None
    slug: Optional[str] = None
    property_type: Optional[str] = None
    location: Optional[str] = None
    price: Optional[float] = None
    area: Optional[str] = None
    facing: Optional[str] = None
    road_size: Optional[str] = None
    key_highlights: Optional[str] = None
    status: Optional[str] = None
    description: Optional[str] = None
    images: Optional[str] = None
    is_published: Optional[bool] = None

class PropertyResponse(PropertyBase):
    id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class ProjectBase(BaseModel):
    name: str
    slug: str
    location: str
    project_type: str
    status: str
    description: str
    key_highlights: Optional[str] = None
    images: str
    is_published: bool

class ProjectCreate(ProjectBase):
    pass

class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    slug: Optional[str] = None
    location: Optional[str] = None
    project_type: Optional[str] = None
    status: Optional[str] = None
    description: Optional[str] = None
    key_highlights: Optional[str] = None
    images: Optional[str] = None
    is_published: Optional[bool] = None

class ProjectResponse(ProjectBase):
    id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class LeadBase(BaseModel):
    name: str
    phone: str
    email: str
    interest: str
    status: str = "New"

class LeadCreate(LeadBase):
    pass

class LeadUpdate(BaseModel):
    status: Optional[str] = None

class LeadResponse(LeadBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True

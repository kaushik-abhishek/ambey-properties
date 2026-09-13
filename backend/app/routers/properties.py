from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from typing import List

from .. import models, schemas
from ..database import get_db
from ..auth import get_current_active_admin

router = APIRouter(
    prefix="/properties",
    tags=["properties"]
)

# --- Public Endpoints ---

@router.get("/", response_model=List[schemas.PropertyResponse])
def read_properties(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    properties = (
        db.query(models.Property)
        .filter(models.Property.is_published == True)
        .order_by(models.Property.created_at.desc())
        .offset(skip).limit(limit).all()
    )
    return properties

@router.get("/{slug}", response_model=schemas.PropertyResponse)
def read_property(slug: str, db: Session = Depends(get_db)):
    db_property = db.query(models.Property).filter(
        models.Property.slug == slug,
        models.Property.is_published == True
    ).first()
    if db_property is None:
        raise HTTPException(status_code=404, detail="Property not found")
    return db_property

# --- Admin-Only Endpoints (includes drafts) ---

@router.get("/admin/all", response_model=List[schemas.PropertyResponse])
def admin_read_all_properties(
    skip: int = 0, limit: int = 200,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_admin)
):
    """Admin endpoint: returns ALL properties including unpublished drafts."""
    properties = (
        db.query(models.Property)
        .order_by(models.Property.created_at.desc())
        .offset(skip).limit(limit).all()
    )
    return properties

@router.post("/", response_model=schemas.PropertyResponse, status_code=status.HTTP_201_CREATED)
def create_property(
    property: schemas.PropertyCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_admin)
):
    # Check for slug collision first
    existing = db.query(models.Property).filter(models.Property.slug == property.slug).first()
    if existing:
        raise HTTPException(
            status_code=400,
            detail=f"A property with the slug '{property.slug}' already exists. Please use a slightly different title."
        )
    try:
        db_property = models.Property(**property.model_dump())
        db.add(db_property)
        db.commit()
        db.refresh(db_property)
        return db_property
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=400, detail="A property with this slug already exists.")

@router.put("/{slug}", response_model=schemas.PropertyResponse)
def update_property(
    slug: str,
    property_update: schemas.PropertyUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_admin)
):
    db_property = db.query(models.Property).filter(models.Property.slug == slug).first()
    if not db_property:
        raise HTTPException(status_code=404, detail="Property not found")
    update_data = property_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_property, key, value)
    db.commit()
    db.refresh(db_property)
    return db_property

@router.delete("/{slug}", status_code=status.HTTP_204_NO_CONTENT)
def delete_property(
    slug: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_admin)
):
    db_property = db.query(models.Property).filter(models.Property.slug == slug).first()
    if not db_property:
        raise HTTPException(status_code=404, detail="Property not found")
    db.delete(db_property)
    db.commit()
    return None

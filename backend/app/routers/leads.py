from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from .. import models, schemas
from ..database import get_db
from ..auth import get_current_active_admin

router = APIRouter(
    prefix="/leads",
    tags=["leads"]
)

@router.post("/", response_model=schemas.LeadResponse, status_code=status.HTTP_201_CREATED)
def create_lead(lead: schemas.LeadCreate, db: Session = Depends(get_db)):
    db_lead = models.Lead(**lead.model_dump())
    db.add(db_lead)
    db.commit()
    db.refresh(db_lead)
    return db_lead

@router.get("/", response_model=List[schemas.LeadResponse])
def read_leads(skip: int = 0, limit: int = 100, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_active_admin)):
    leads = db.query(models.Lead).offset(skip).limit(limit).all()
    return leads

@router.put("/{id}", response_model=schemas.LeadResponse)
def update_lead(id: str, lead_update: schemas.LeadUpdate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_active_admin)):
    db_lead = db.query(models.Lead).filter(models.Lead.id == id).first()
    if not db_lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    update_data = lead_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_lead, key, value)
        
    db.commit()
    db.refresh(db_lead)
    return db_lead

@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_lead(id: str, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_active_admin)):
    db_lead = db.query(models.Lead).filter(models.Lead.id == id).first()
    if not db_lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    db.delete(db_lead)
    db.commit()
    return None

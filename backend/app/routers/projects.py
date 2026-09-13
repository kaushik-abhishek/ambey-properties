from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from typing import List

from .. import models, schemas
from ..database import get_db
from ..auth import get_current_active_admin

router = APIRouter(
    prefix="/projects",
    tags=["projects"]
)

# --- Public Endpoints ---

@router.get("/", response_model=List[schemas.ProjectResponse])
def read_projects(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    projects = (
        db.query(models.Project)
        .filter(models.Project.is_published == True)
        .order_by(models.Project.created_at.desc())
        .offset(skip).limit(limit).all()
    )
    return projects

@router.get("/{slug}", response_model=schemas.ProjectResponse)
def read_project(slug: str, db: Session = Depends(get_db)):
    db_project = db.query(models.Project).filter(
        models.Project.slug == slug,
        models.Project.is_published == True
    ).first()
    if db_project is None:
        raise HTTPException(status_code=404, detail="Project not found")
    return db_project

# --- Admin-Only Endpoints (includes drafts) ---

@router.get("/admin/all", response_model=List[schemas.ProjectResponse])
def admin_read_all_projects(
    skip: int = 0, limit: int = 200,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_admin)
):
    """Admin endpoint: returns ALL projects including unpublished drafts."""
    projects = (
        db.query(models.Project)
        .order_by(models.Project.created_at.desc())
        .offset(skip).limit(limit).all()
    )
    return projects

@router.post("/", response_model=schemas.ProjectResponse, status_code=status.HTTP_201_CREATED)
def create_project(
    project: schemas.ProjectCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_admin)
):
    existing = db.query(models.Project).filter(models.Project.slug == project.slug).first()
    if existing:
        raise HTTPException(
            status_code=400,
            detail=f"A project with the slug '{project.slug}' already exists. Please use a slightly different name."
        )
    try:
        db_project = models.Project(**project.model_dump())
        db.add(db_project)
        db.commit()
        db.refresh(db_project)
        return db_project
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=400, detail="A project with this slug already exists.")

@router.put("/{slug}", response_model=schemas.ProjectResponse)
def update_project(
    slug: str,
    project_update: schemas.ProjectUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_admin)
):
    db_project = db.query(models.Project).filter(models.Project.slug == slug).first()
    if not db_project:
        raise HTTPException(status_code=404, detail="Project not found")
    update_data = project_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_project, key, value)
    db.commit()
    db.refresh(db_project)
    return db_project

@router.delete("/{slug}", status_code=status.HTTP_204_NO_CONTENT)
def delete_project(
    slug: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_admin)
):
    db_project = db.query(models.Project).filter(models.Project.slug == slug).first()
    if not db_project:
        raise HTTPException(status_code=404, detail="Project not found")
    db.delete(db_project)
    db.commit()
    return None

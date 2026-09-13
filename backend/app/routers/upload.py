from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, status
from typing import List
import cloudinary
import cloudinary.uploader
import json

from ..config import settings
from ..auth import get_current_active_admin

# Initialize Cloudinary
if settings.CLOUDINARY_CLOUD_NAME and settings.CLOUDINARY_API_KEY and settings.CLOUDINARY_API_SECRET:
    cloudinary.config(
        cloud_name=settings.CLOUDINARY_CLOUD_NAME,
        api_key=settings.CLOUDINARY_API_KEY,
        api_secret=settings.CLOUDINARY_API_SECRET,
        secure=True
    )

router = APIRouter(
    prefix="/upload",
    tags=["upload"]
)

@router.post("/")
async def upload_image(file: UploadFile = File(...), current_admin = Depends(get_current_active_admin)):
    """
    Upload an image to Cloudinary (Admin only).
    """
    if not settings.CLOUDINARY_CLOUD_NAME:
        raise HTTPException(status_code=500, detail="Cloudinary is not configured on the server")
        
    try:
        # We need to read the file into memory
        contents = await file.read()
        
        # Upload to cloudinary
        # We use a folder 'ambey-properties' to keep things organized
        upload_result = cloudinary.uploader.upload(
            contents, 
            folder="ambey-properties",
            resource_type="image"
        )
        
        # Return the secure URL provided by Cloudinary
        return {"url": upload_result["secure_url"]}
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to upload image: {str(e)}"
        )

import os
import uuid
import shutil
from fastapi import UploadFile, HTTPException

ALLOWED_IMAGE_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif"}
MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024  # 5MB


def save_upload(file: UploadFile, upload_dir: str = "uploads") -> str:
    """Save an uploaded file and return the relative URL path."""
    if file.content_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(status_code=400, detail=f"File type {file.content_type} not allowed")

    os.makedirs(upload_dir, exist_ok=True)
    ext = file.filename.rsplit(".", 1)[-1].lower() if "." in file.filename else "jpg"
    filename = f"{uuid.uuid4()}.{ext}"
    filepath = os.path.join(upload_dir, filename)

    with open(filepath, "wb") as f:
        shutil.copyfileobj(file.file, f)

    # Check size after write
    if os.path.getsize(filepath) > MAX_FILE_SIZE_BYTES:
        os.remove(filepath)
        raise HTTPException(status_code=400, detail="File exceeds 5MB limit")

    return f"/uploads/{filename}"


def paginate(query, skip: int, limit: int):
    return query.offset(skip).limit(limit).all()

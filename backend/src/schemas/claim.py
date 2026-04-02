from pydantic import BaseModel
from uuid import UUID
from datetime import datetime
from typing import Optional
from src.db.models.claim import ClaimStatus

class ClaimCreate(BaseModel):
    item_id: UUID
    proof_description: str

class ClaimResponse(BaseModel):
    id: UUID
    item_id: UUID
    claimant_id: UUID
    proof_description: str
    status: ClaimStatus
    created_at: datetime
    class Config: from_attributes = True

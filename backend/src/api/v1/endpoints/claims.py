from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from uuid import UUID
from src.db.session import get_db
from src.api.v1.deps import get_current_user
from src.schemas.claim import ClaimCreate, ClaimResponse
from src.services.claim_service import ClaimService
from src.db.models.user import User

router = APIRouter(prefix="/claims", tags=["Claims"])

@router.post("/", response_model=ClaimResponse, status_code=201)
def create_claim(claim_data: ClaimCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return ClaimService(db).create_claim(claim_data, current_user.id)

@router.get("/my", response_model=list[ClaimResponse])
def my_claims(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return ClaimService(db).get_user_claims(current_user.id)

@router.put("/{claim_id}/approve", response_model=ClaimResponse)
def approve_claim(claim_id: UUID, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return ClaimService(db).resolve_claim(claim_id, "approved", current_user)

@router.put("/{claim_id}/reject", response_model=ClaimResponse)
def reject_claim(claim_id: UUID, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return ClaimService(db).resolve_claim(claim_id, "rejected", current_user)

from sqlalchemy.orm import Session
from fastapi import HTTPException
from uuid import UUID
from src.db.models.claim import Claim, ClaimStatus
from src.db.models.item import Item, ItemStatus
from src.db.models.notification import Notification
from src.db.models.user import User
from src.schemas.claim import ClaimCreate

class ClaimService:
    def __init__(self, db: Session):
        self.db = db

    def create_claim(self, data: ClaimCreate, claimant_id: UUID) -> Claim:
        item = self.db.query(Item).filter(Item.id == data.item_id).first()
        if not item:
            raise HTTPException(status_code=404, detail="Item not found")
        if item.status in (ItemStatus.CLAIMED, ItemStatus.RETURNED):
            raise HTTPException(status_code=400, detail="Item already claimed/returned")

        existing = self.db.query(Claim).filter(
            Claim.item_id == data.item_id,
            Claim.claimant_id == claimant_id,
            Claim.status == ClaimStatus.PENDING
        ).first()
        if existing:
            raise HTTPException(status_code=400, detail="Claim already submitted")

        claim = Claim(item_id=data.item_id, claimant_id=claimant_id, proof_description=data.proof_description)
        self.db.add(claim)

        # Notify item reporter
        notif = Notification(
            user_id=item.reporter_id,
            title="New Claim on Your Item",
            message=f"Someone has claimed '{item.title}'. Review and respond."
        )
        self.db.add(notif)
        self.db.commit()
        self.db.refresh(claim)
        return claim

    def get_user_claims(self, user_id: UUID):
        return self.db.query(Claim).filter(Claim.claimant_id == user_id).all()

    def resolve_claim(self, claim_id: UUID, action: str, current_user: User) -> Claim:
        claim = self.db.query(Claim).filter(Claim.id == claim_id).first()
        if not claim:
            raise HTTPException(status_code=404, detail="Claim not found")

        item = self.db.query(Item).filter(Item.id == claim.item_id).first()
        if str(item.reporter_id) != str(current_user.id) and not current_user.is_admin:
            raise HTTPException(status_code=403, detail="Not authorized")

        claim.status = ClaimStatus.APPROVED if action == "approved" else ClaimStatus.REJECTED
        if action == "approved":
            item.status = ItemStatus.CLAIMED

        notif = Notification(
            user_id=claim.claimant_id,
            title=f"Claim {'Approved' if action == 'approved' else 'Rejected'}",
            message=f"Your claim on '{item.title}' was {action}."
        )
        self.db.add(notif)
        self.db.commit()
        self.db.refresh(claim)
        return claim

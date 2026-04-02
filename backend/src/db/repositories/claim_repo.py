from sqlalchemy.orm import Session
from uuid import UUID
from src.db.models.claim import Claim, ClaimStatus


class ClaimRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_by_id(self, claim_id: UUID) -> Claim | None:
        return self.db.query(Claim).filter(Claim.id == claim_id).first()

    def get_by_item(self, item_id: UUID):
        return self.db.query(Claim).filter(Claim.item_id == item_id).all()

    def get_by_claimant(self, user_id: UUID):
        return self.db.query(Claim).filter(Claim.claimant_id == user_id).order_by(Claim.created_at.desc()).all()

    def get_pending_for_item(self, item_id: UUID, claimant_id: UUID) -> Claim | None:
        return self.db.query(Claim).filter(
            Claim.item_id == item_id,
            Claim.claimant_id == claimant_id,
            Claim.status == ClaimStatus.PENDING,
        ).first()

    def create(self, claim: Claim) -> Claim:
        self.db.add(claim)
        self.db.commit()
        self.db.refresh(claim)
        return claim

    def update(self, claim: Claim) -> Claim:
        self.db.commit()
        self.db.refresh(claim)
        return claim

from sqlalchemy import Column, Text, Enum, DateTime, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid, enum
from src.db.base import Base

class ClaimStatus(str, enum.Enum):
    PENDING = "pending"
    APPROVED = "approved"
    REJECTED = "rejected"

class Claim(Base):
    __tablename__ = "claims"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    item_id = Column(UUID(as_uuid=True), ForeignKey("items.id"), nullable=False)
    claimant_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    proof_description = Column(Text, nullable=False)
    status = Column(Enum(ClaimStatus), default=ClaimStatus.PENDING)
    created_at = Column(DateTime, default=datetime.utcnow)
    resolved_at = Column(DateTime)

    item = relationship("Item", back_populates="claims")
    claimant = relationship("User", back_populates="claims")

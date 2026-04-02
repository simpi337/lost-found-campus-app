from sqlalchemy import Column, String, Text, Enum, DateTime, ForeignKey
from sqlalchemy.dialects.postgresql import UUID, ARRAY
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid, enum
from src.db.base import Base

class ItemStatus(str, enum.Enum):
    LOST = "lost"
    FOUND = "found"
    CLAIMED = "claimed"
    RETURNED = "returned"

class ItemCategory(str, enum.Enum):
    ELECTRONICS = "electronics"
    CLOTHING = "clothing"
    BOOKS = "books"
    ID_CARD = "id_card"
    KEYS = "keys"
    BAG = "bag"
    WALLET = "wallet"
    OTHER = "other"

class Item(Base):
    __tablename__ = "items"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    title = Column(String(200), nullable=False)
    description = Column(Text)
    category = Column(Enum(ItemCategory), nullable=False)
    status = Column(Enum(ItemStatus), nullable=False, default=ItemStatus.LOST)
    location = Column(String(200), nullable=False)
    image_urls = Column(ARRAY(String), default=[])
    reporter_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    date_reported = Column(DateTime, default=datetime.utcnow)
    date_lost_found = Column(DateTime)

    reporter = relationship("User", back_populates="items")
    claims = relationship("Claim", back_populates="item")

from sqlalchemy.orm import Session
from src.db.models.item import Item, ItemStatus
from src.services.notification_service import NotificationService


class MatchService:
    """
    Scans for potential matches between newly reported items and existing reports.
    When a 'found' item is reported, look for similar 'lost' items — and vice versa.
    Notifies relevant users of potential matches.
    """

    def __init__(self, db: Session):
        self.db = db
        self.notif = NotificationService(db)

    def find_matches(self, new_item: Item) -> list[Item]:
        """Find items that could be matches for the newly reported item."""
        opposite_status = ItemStatus.FOUND if new_item.status == ItemStatus.LOST else ItemStatus.LOST

        candidates = (
            self.db.query(Item)
            .filter(
                Item.status == opposite_status,
                Item.category == new_item.category,
                Item.id != new_item.id,
            )
            .limit(10)
            .all()
        )

        matches = []
        for candidate in candidates:
            if self._is_similar(new_item, candidate):
                matches.append(candidate)

        return matches

    def _is_similar(self, a: Item, b: Item) -> bool:
        """Simple keyword overlap check between titles and descriptions."""
        def keywords(item: Item) -> set:
            text = f"{item.title} {item.description or ''}".lower()
            return {w for w in text.split() if len(w) > 3}

        overlap = keywords(a) & keywords(b)
        return len(overlap) >= 2

    def notify_matches(self, new_item: Item):
        """Find matches and notify both parties."""
        matches = self.find_matches(new_item)
        for match in matches:
            # Notify reporter of the match
            self.notif.create(
                user_id=new_item.reporter_id,
                title="Potential Match Found!",
                message=f"Your {new_item.status} item '{new_item.title}' may match a {match.status} report: '{match.title}' at {match.location}.",
            )
            # Notify the other reporter too
            self.notif.create(
                user_id=match.reporter_id,
                title="Potential Match Found!",
                message=f"A new report for '{new_item.title}' may match your item '{match.title}'.",
            )

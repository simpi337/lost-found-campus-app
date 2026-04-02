from sqlalchemy.orm import Session
from uuid import UUID
from src.db.models.notification import Notification


class NotificationService:
    def __init__(self, db: Session):
        self.db = db

    def create(self, user_id: UUID, title: str, message: str) -> Notification:
        notif = Notification(user_id=user_id, title=title, message=message)
        self.db.add(notif)
        self.db.commit()
        self.db.refresh(notif)
        return notif

    def get_for_user(self, user_id: UUID, limit: int = 50):
        return (
            self.db.query(Notification)
            .filter(Notification.user_id == user_id)
            .order_by(Notification.created_at.desc())
            .limit(limit)
            .all()
        )

    def mark_read(self, notif_id: UUID, user_id: UUID) -> bool:
        notif = self.db.query(Notification).filter(
            Notification.id == notif_id,
            Notification.user_id == user_id
        ).first()
        if notif:
            notif.is_read = True
            self.db.commit()
            return True
        return False

    def mark_all_read(self, user_id: UUID):
        self.db.query(Notification).filter(
            Notification.user_id == user_id
        ).update({"is_read": True})
        self.db.commit()

    def unread_count(self, user_id: UUID) -> int:
        return self.db.query(Notification).filter(
            Notification.user_id == user_id,
            Notification.is_read == False  # noqa
        ).count()

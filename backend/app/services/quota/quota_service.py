import logging
from datetime import datetime, timedelta
from typing import Tuple
from sqlalchemy.orm import Session
from sqlalchemy import and_

from app.models.identity import User
from app.models.subscription import Subscription, PlanEntitlement, UsageRecord

logger = logging.getLogger(__name__)

class QuotaService:
    def check_quota(
        self, 
        db: Session, 
        user_id: int, 
        resource_code: str, 
        amount_requested: int = 1
    ) -> Tuple[bool, str]:
        """
        Checks if a user has enough quota for a specific resource.
        Returns (is_allowed, message).
        """
        # 1. Get User's Active Subscription
        subscription = db.query(Subscription).filter(
            and_(
                Subscription.user_id == user_id,
                Subscription.status == "active"
            )
        ).first()

        if not subscription:
            return False, "User has no active subscription."

        # 2. Get Plan Entitlement for this resource
        entitlement = db.query(PlanEntitlement).filter(
            and_(
                PlanEntitlement.plan_id == subscription.plan_id,
                PlanEntitlement.resource_code == resource_code
            )
        ).first()

        if not entitlement:
            return False, f"Resource '{resource_code}' not found in plan entitlements."

        # 3. Calculate current usage period
        now = datetime.utcnow()
        if entitlement.period == "month":
            # Current month range
            period_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
            # Next month start
            if now.month == 12:
                period_end = now.replace(year=now.year + 1, month=1, day=1)
            else:
                period_end = now.replace(month=now.month + 1, day=1)
        else:
            # Total limit
            period_start = datetime(2000, 1, 1)
            period_end = datetime(2100, 1, 1)

        # 4. Get Current Usage
        usage = db.query(UsageRecord).filter(
            and_(
                UsageRecord.user_id == user_id,
                UsageRecord.resource_code == resource_code,
                UsageRecord.period_start == period_start
            )
        ).first()

        current_amount = usage.amount if usage else 0

        # 5. Compare
        if current_amount + amount_requested > entitlement.limit_value:
            return False, f"Quota exceeded for '{resource_code}'. Limit: {entitlement.limit_value} {entitlement.unit or ''}."

        return True, "Quota check passed."

    def track_usage(
        self, 
        db: Session, 
        user_id: int, 
        resource_code: str, 
        amount_used: int
    ):
        """
        Records resource usage for a user.
        """
        now = datetime.utcnow()
        # Find the entitlement to determine the period type
        # In a more robust system, we'd cache this or look it up via active sub
        # but for now we look up the first one we find for this resource
        entitlement = db.query(PlanEntitlement).filter(
            PlanEntitlement.resource_code == resource_code
        ).first()
        
        if not entitlement:
            logger.warning(f"Resource code {resource_code} not found. Cannot track usage.")
            return

        if entitlement.period == "month":
            period_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
            if now.month == 12:
                period_end = now.replace(year=now.year + 1, month=1, day=1)
            else:
                period_end = now.replace(month=now.month + 1, day=1)
        else:
            period_start = datetime(2000, 1, 1)
            period_end = datetime(2100, 1, 1)

        usage = db.query(UsageRecord).filter(
            and_(
                UsageRecord.user_id == user_id,
                UsageRecord.resource_code == resource_code,
                UsageRecord.period_start == period_start
            )
        ).first()

        if usage:
            usage.amount += amount_used
        else:
            usage = UsageRecord(
                user_id=user_id,
                resource_code=resource_code,
                amount=amount_used,
                period_start=period_start,
                period_end=period_end
            )
            db.add(usage)
        
        db.commit()

quota_service = QuotaService()

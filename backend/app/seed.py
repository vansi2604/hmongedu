import asyncio
from app.core.database import SessionLocal
from app.models.identity import Role
from app.models.subscription import Plan, PlanEntitlement


async def seed_data():
    db = SessionLocal()
    try:
        # 1. Seed Roles
        roles_data = [
            {"code": "admin", "name": "Administrator", "description": "System administrator"},
            {"code": "teacher", "name": "Teacher", "description": "Educational content creator"},
            {"code": "student", "name": "Student", "description": "Default learner role"},
        ]

        for role_info in roles_data:
            existing_role = db.query(Role).filter(Role.code == role_info["code"]).first()
            if not existing_role:
                role = Role(**role_info)
                db.add(role)
        
        db.commit()
        print("Roles seeded successfully.")

        # 2. Seed Plans
        plans_data = [
            {
                "code": "FREE",
                "name": "Free Plan",
                "description": "Basic learning resources",
                "price": 0.0,
                "entitlements": [
                    {"resource_code": "ai_tokens", "limit_value": 10000, "unit": "tokens", "period": "month"},
                    {"resource_code": "tts_characters", "limit_value": 10000, "unit": "characters", "period": "month"},
                    {"resource_code": "reading_paragraphs", "limit_value": 20, "unit": "count", "period": "month"},
                ]
            },
            {
                "code": "PREMIUM",
                "name": "Premium Plan",
                "description": "Enhanced learning experience",
                "price": 99000.0,
                "entitlements": [
                    {"resource_code": "ai_tokens", "limit_value": 500000, "unit": "tokens", "period": "month"},
                    {"resource_code": "tts_characters", "limit_value": 500000, "unit": "characters", "period": "month"},
                    {"resource_code": "reading_paragraphs", "limit_value": 500, "unit": "count", "period": "month"},
                ]
            }
        ]

        for plan_info in plans_data:
            existing_plan = db.query(Plan).filter(Plan.code == plan_info["code"]).first()
            if not existing_plan:
                entitlements_data = plan_info.pop("entitlements")
                plan = Plan(**plan_info)
                db.add(plan)
                db.flush()

                for ent_info in entitlements_data:
                    entitlement = PlanEntitlement(plan_id=plan.id, **ent_info)
                    db.add(entitlement)
        
        db.commit()
        print("Plans and Entitlements seeded successfully.")

    except Exception as e:
        db.rollback()
        print(f"Error seeding data: {e}")
    finally:
        db.close()


if __name__ == "__main__":
    asyncio.run(seed_data())

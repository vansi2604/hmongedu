import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.main import app
from app.core.database import Base, get_db

# Use an in-memory SQLite database for testing
SQLALCHEMY_DATABASE_URL = "sqlite://"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


from app.models.identity import Role
from app.models.subscription import Plan, PlanEntitlement

@pytest.fixture(scope="function")
def db():
    Base.metadata.create_all(bind=engine)
    db = TestingSessionLocal()
    
    # Seed basic data for tests
    student_role = Role(code="student", name="Student")
    db.add(student_role)
    
    free_plan = Plan(code="FREE", name="Free Plan")
    db.add(free_plan)
    db.flush()
    
    entitlements = [
        PlanEntitlement(plan_id=free_plan.id, resource_code="ai_tokens", limit_value=10000),
        PlanEntitlement(plan_id=free_plan.id, resource_code="tts_characters", limit_value=10000),
        PlanEntitlement(plan_id=free_plan.id, resource_code="reading_paragraphs", limit_value=20),
    ]
    db.add_all(entitlements)
    db.commit()
    
    try:
        yield db
    finally:
        db.close()
        Base.metadata.drop_all(bind=engine)


@pytest.fixture(scope="function")
def client(db):
    def override_get_db():
        try:
            yield db
        finally:
            pass
    
    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()

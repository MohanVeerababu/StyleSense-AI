from sqlalchemy import create_engine, text
from sqlalchemy.orm import declarative_base, sessionmaker
from app.core.config import settings

# When using SQLite for local development, SQLAlchemy requires a specific connect arg.
# For PostgreSQL, this is skipped because the driver manages connections differently.
connect_args = {"check_same_thread": False} if settings.DATABASE_URL.startswith("sqlite") else {}

engine = create_engine(
    settings.DATABASE_URL,
    connect_args=connect_args,
    pool_pre_ping=True,
)

# SessionLocal is a factory that creates new SQLAlchemy Session objects on demand.
# Each request should use its own session to avoid concurrency issues.
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base is the declarative base class used by all ORM models in the application.
Base = declarative_base()


def get_db():
    """Yield a database session and ensure it is closed after use."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def ensure_outfit_columns(engine):
    """Add missing outfit columns for SQLite development if necessary."""
    if not settings.DATABASE_URL.startswith("sqlite"):
        return

    with engine.connect() as conn:
        result = conn.execute(text("PRAGMA table_info(outfits)"))
        existing_columns = {row[1] for row in result.fetchall()}
        for column_name in ["top", "bottom", "shoes", "accessories"]:
            if column_name not in existing_columns:
                conn.execute(text(f"ALTER TABLE outfits ADD COLUMN {column_name} VARCHAR"))
                conn.commit()

from logging.config import fileConfig

from sqlalchemy import engine_from_config
from sqlalchemy import pool

from alembic import context

config = context.config

if config.config_file_name is not None:
    fileConfig(config.config_file_name)

import sys
from pathlib import Path

sys.path.append(str(Path(__file__).resolve().parents[2]))

from app.database import Base, DATABASE_URL

from app.models.family import Family
from app.models.user import User
from app.models.activity import Activity
from app.models.activity_menu import ActivityMenu

target_metadata = Base.metadata

def get_url():
    return DATABASE_URL

def run_migrations_offline() -> None:
    """
    環境変数からデータベースを取得

    """
    return DATABASE_URL

def run_migrations_online() -> None:
    """
    Run migrations in 'online' mode.
    オフラインモード = DBに接続せずにSQL文を生成する

    """
    
    url = get_url()

    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )
    with context.begin_transaction():
        context.run_migrations()

def run_migrations_online() -> None:
    """
    Run migrations in 'online' mode.
    オンラインモード = DBに接続してマイグレーションを実行する
    """

    from sqlalchemy import create_engine

    connectable = create_engine(get_url())

    with connectable.connect() as connection:
        context.configure(
            connection=connection, 
            target_metadata=target_metadata
            )
        
        with context.begin_transaction():
            context.run_migrations()

if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()            
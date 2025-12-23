# Alembic マイグレーション

このディレクトリはデータベースマイグレーション（スキーマ管理）を行うためのものです。
Alembicがデータベースのバージョン管理をします。

## セットアップ（初回のみ）
```bash
# 1. コンテナを起動
docker-compose up -d

# 2. マイグレーション実行
下記いずれかを実行

docker-compose exec backend alembic upgrade head

または
1. docker-compose exec backend  →バックエンドのコンテナに入る
2. alembic upgrade head         →マイグレーション実行

# 3. 確認
docker-compose exec db mysql -u root -p${MYSQL_ROOT_PASSWORD} app_db  

1.mysql> SHOW TABLES;
# →テーブルが表示されればOK
2.mysql> SELECT COUNT(*) FROM activity_menus;
# 0が返ってくればOK
3.mysql> EXIT;
```

## ディレクトリ構造
```
alembic/
├── README.md          # このファイル
├── env.py             # 環境設定（モデルのインポートなど）
├── script.py.mako     # マイグレーションファイルのテンプレート
└── versions/          # マイグレーションファイル（自動生成）
    └── xxxx_initial_schema.py
```

## 参考リンク

- [Alembic 公式ドキュメント](https://alembic.sqlalchemy.org/)
- [SQLAlchemy 公式ドキュメント](https://docs.sqlalchemy.org/)
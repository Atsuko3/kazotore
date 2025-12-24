# Seeding

初期データを投入します。
必須：seed.py(運動メニュー)
任意：seed_dev.py（家族とユーザー）

⚠️マイグレーションのが完了してからSeedingをしてください！

## セットアップ（初回のみ）
```bash
# 1. 運動メニューのSeedingを実行
docker-compose exec backend python scripts/seed.py

# 2. Seedingされているかを確認
docker-compose exec db mysql -u root -p${MYSQL_ROOT_PASSWORD} app_db --default-character-set=utf8mb4 -e "SELECT id, point, name FROM activity_menus"
# パスワードを求められたらenv記載のパスワードを入力してください

# 3. 家族、ユーザーのSeedingを実行（任意）
docker-compose exec backend python scripts/seed_dev.py 

# 4. Seedingされているかを確認
docker-compose exec db mysql -u root -p${MYSQL_ROOT_PASSWORD} app_db --default-character-set=utf8mb4 -e "SELECT id, name, color, birthday FROM users;"

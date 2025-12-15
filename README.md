# teamA_finalstage

## 📋 技術スタック

### バックエンド
- Python 3.9.25
- FastAPI 0.104.1
- uvicorn

### フロントエンド
- Next.js 16.0.8
- TypeScript
- Tailwind CSS

### 開発ツール
- Docker & Docker Compose
- ESLint & Prettier（フロントエンド）
- Black & Ruff（バックエンド）
- husky & pre-commit（Git hooks）

### 

---

## 🚀環境構築

### 1.リポジトリのクローン
```bash
git clone https://github.com/ms-engineer-bc25-10/teamA_finalstage.git
cd teamA_finalstage
```

---

### 2. Docker コンテナの起動
```bash
# コンテナをビルド＆起動
docker-compose up -d

# 起動確認
docker-compose ps
```

---

### 3. 動作確認
- バックエンド: http://localhost:8000 
- フロントエンド: http://localhost:3000
- データベース: http://localhost:3306

---

### 4. ローカルにnpm install
**重要：この手順を忘れるとlint/formatの自動チェックが動作しません**
```bash
cd frontend

# パッケージをインストール
npm install

# 確認
npx eslint --version
npx prettier --version
```

---

### 5. Git hooksをセットアップ
 ```bash
# huskyを初期化
npx husky install

# または
npm run prepare
```

---

# teamA_finalstage

##　🚀環境構築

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

# 期待される出力:
# NAME         STATUS    PORTS
# fastapi_app  Up        0.0.0.0:8000->8000/tcp
# nextjs_app   Up        0.0.0.0:3000->3000/tcp
# db           Up        0.0.0.0:3306->3306/tcp
```

---

### 3.動作確認
- バックエンド: http://localhost:8000 
- フロントエンド: http://localhost:3000
- データベース: http://localhost:3006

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

### 5.Git hooksをセットアップ
 ```bash
# huskyを初期化
npx husky install

# または
npm run prepare
```

---

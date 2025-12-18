# セットアップガイド

## 必要な環境

- Node.js 18.x 以上
- npm 9.x 以上

## インストール

### 1. リポジトリのクローン

```bash
git clone <repository-url>
cd hi-glyph-public
```

### 2. 依存関係のインストール

```bash
npm install
```

### 3. 環境変数の設定

`.env.example` をコピーして `.env` を作成します。

```bash
cp .env.example .env
```

#### 必須の環境変数

| 変数名 | 説明 | 例 |
|--------|------|-----|
| `DATABASE_URL` | SQLite データベースのパス | `file:./dev.db` |
| `NEXTAUTH_URL` | アプリケーションの URL | `http://localhost:3000` |
| `NEXTAUTH_SECRET` | セッション暗号化キー | ランダムな文字列 |
| `ADMIN_EMAIL` | 管理者のメールアドレス | `admin@example.com` |

#### オプションの環境変数

| 変数名 | 説明 |
|--------|------|
| `GOOGLE_CLIENT_ID` | Google OAuth クライアント ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth クライアントシークレット |
| `S3_UPLOAD_BUCKET` | AWS S3 バケット名 |
| `S3_UPLOAD_KEY` | AWS アクセスキー |
| `S3_UPLOAD_SECRET` | AWS シークレットキー |
| `S3_UPLOAD_REGION` | AWS リージョン |

### 4. データベースのセットアップ

```bash
npx prisma migrate dev
```

これにより `prisma/dev.db` にSQLiteデータベースが作成されます。

### 5. 開発サーバーの起動

```bash
npm run dev
```

http://localhost:3000 でアクセスできます。

## ビルドと本番起動

```bash
# ビルド
npm run build

# 本番サーバー起動
npm run start
```

## トラブルシューティング

### ポートが使用中の場合

```bash
# ポート3000を使用しているプロセスを確認
lsof -i:3000

# プロセスを終了
kill -9 <PID>
```

### データベースをリセットしたい場合

```bash
# マイグレーションをリセット
rm -rf prisma/migrations prisma/dev.db
npx prisma migrate dev --name init
```

### node_modules の問題

```bash
rm -rf node_modules package-lock.json
npm install
```

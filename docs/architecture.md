# アーキテクチャ

## システム構成

```
┌─────────────────────────────────────────────────────────────┐
│                        クライアント                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   ブラウザ   │  │ KAGE Editor │  │    NextUI/Tailwind  │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     Next.js アプリケーション                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │  App Router │  │ API Routes  │  │   Server Actions    │  │
│  │   (Pages)   │  │  (REST API) │  │   (Form Handling)   │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
│                              │                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │  NextAuth   │  │ KAGE Engine │  │       Sharp         │  │
│  │   (認証)    │  │ (SVG生成)   │  │   (PNG変換)         │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                       データ層                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   Prisma    │  │   SQLite    │  │      AWS S3         │  │
│  │    (ORM)    │  │    (DB)     │  │   (ファイル保存)     │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## 技術スタック

### フロントエンド

| 技術 | バージョン | 用途 |
|------|-----------|------|
| React | 18.2.0 | UI ライブラリ |
| Next.js | 14.2.35 | フレームワーク |
| TypeScript | 5.1.6 | 型付け |
| NextUI | ^2.1.7 | UI コンポーネント |
| TailwindCSS | 3.3.2 | スタイリング |
| DaisyUI | ^3.2.1 | Tailwind コンポーネント |
| Framer Motion | ^10.16.1 | アニメーション |
| React Hook Form | ^7.47.0 | フォーム管理 |

### バックエンド

| 技術 | バージョン | 用途 |
|------|-----------|------|
| Next.js API Routes | - | REST API |
| Server Actions | - | フォーム処理 |
| NextAuth.js | ^4.22.1 | 認証 |
| Prisma | ^5.18.0 | ORM |
| bcrypt | ^5.1.1 | パスワードハッシュ |

### グリフ処理

| 技術 | バージョン | 用途 |
|------|-----------|------|
| @kurgm/kage-engine | ^0.4.0 | KAGE データ → SVG |
| kage-editor-comp | ^0.1.0 | ビジュアルエディタ |
| Sharp | ^0.32.6 | SVG → PNG 変換 |

### インフラ

| 技術 | 用途 |
|------|------|
| SQLite | 開発用データベース |
| AWS S3 | ファイルストレージ |
| Vercel | デプロイ（推奨） |

## ディレクトリ構造

```
hi-glyph-public/
├── docs/                    # ドキュメント
├── prisma/
│   ├── schema.prisma        # データベーススキーマ
│   └── migrations/          # マイグレーションファイル
├── public/
│   ├── images/              # 静的画像
│   └── uploads/             # アップロードファイル
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── api/             # API エンドポイント
│   │   ├── admin/           # 管理者ページ
│   │   ├── auth/            # 認証ページ
│   │   ├── characters/      # キャラクター一覧
│   │   ├── glyphs/          # グリフ関連ページ
│   │   └── user/            # ユーザーページ
│   ├── components/          # React コンポーネント
│   ├── lib/                 # ユーティリティ
│   │   ├── db/              # データベース操作
│   │   ├── kage/            # KAGE 関連処理
│   │   └── auth-option.ts   # NextAuth 設定
│   └── actions/             # Server Actions
├── .env.example             # 環境変数テンプレート
├── next.config.js           # Next.js 設定
├── tailwind.config.js       # Tailwind 設定
└── package.json
```

## データモデル

### User

```typescript
model User {
  id            String      @id @default(cuid())
  email         String      @unique
  name          String?
  password      String      // bcrypt ハッシュ
  role          String      @default("USER")
  createdAt     DateTime    @default(now())
  createdGlyphs GlyphData[] @relation("Creator")
  updatedGlyphs GlyphData[] @relation("Editor")
}
```

### GlyphData

```typescript
model GlyphData {
  id           Int       @id @default(autoincrement())
  name         String    @unique   // グリフ名 (例: u4e00)
  related      String?             // 関連漢字 (例: 一)
  data         String?             // KAGE データ
  publicAccess Boolean   @default(false)
  creatorId    String?
  creator      User?     @relation("Creator")
  lastEditorId String?
  lastEditor   User?     @relation("Editor")
  createdAt    DateTime  @default(now())
  updatedAt    DateTime? @updatedAt
}
```

## 認証フロー

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│  ユーザー │───▶│ ログイン │───▶│ NextAuth │───▶│   JWT    │
│          │    │  ページ  │    │          │    │ セッション│
└──────────┘    └──────────┘    └──────────┘    └──────────┘
                     │                               │
                     ▼                               ▼
              ┌────────────┐                  ┌────────────┐
              │   Google   │                  │  Prisma    │
              │   OAuth    │                  │ (ユーザー  │
              │            │                  │   検証)    │
              └────────────┘                  └────────────┘
```

### 認証プロバイダー

1. **Credentials** - メール/パスワード認証
2. **Google OAuth** - Google アカウントでログイン

## グリフ処理フロー

### 表示フロー

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│ リクエスト│───▶│ Prisma   │───▶│  KAGE    │───▶│   SVG    │
│ /glyphs/ │    │ (データ  │    │ Engine   │    │  画像    │
│ [name]   │    │  取得)   │    │          │    │          │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
```

### 編集フロー

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│ KAGE     │───▶│ Server   │───▶│ Prisma   │───▶│ データ   │
│ Editor   │    │ Action   │    │ (更新)   │    │  保存    │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
```

## セキュリティ

### 認証・認可

- JWT ベースのセッション管理
- ロールベースアクセス制御 (RBAC)
- bcrypt によるパスワードハッシュ

### 環境変数

センシティブな情報は環境変数で管理：

```bash
NEXTAUTH_SECRET    # セッション暗号化
DATABASE_URL       # データベース接続
GOOGLE_CLIENT_*    # OAuth 認証情報
S3_UPLOAD_*        # AWS 認証情報
```

## デプロイ

### Vercel（推奨）

```bash
# Vercel CLI でデプロイ
vercel
```

### セルフホスト

```bash
# ビルド
npm run build

# PM2 で起動
pm2 start npm --name "hi-glyph" -- start
```

### 注意事項

- **インポート機能**: セルフホストサーバーのみ対応（Vercel/Netlify は未対応）
- **ファイルアップロード**: S3 設定が必要

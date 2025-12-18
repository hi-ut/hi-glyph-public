# Hi Glyph - オープンソース漢字字形管理システム

## 注意

**このプロジェクトは開発中のため、バグが多数存在します。**

**Since this project is still under development, it contains numerous bugs.**

## 開発

### ライブラリのインストール

```bash
npm install
```

### 環境変数の設定

[.env.example](./.env.example) を `.env` にコピーして、内容を記入してください。

```bash
cp .env.example .env
```

データベースの設定については [Prisma](https://www.prisma.io/) のドキュメントを参照してください。

```bash
npx prisma migrate dev
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開くとサイトを閲覧できます。

## デプロイ

セルフホストの場合は PM2 との併用がおすすめです。

現在は [Vercel Platform](https://vercel.com/) でテスト済みです。Netlify でも動作するはずです。

## ドキュメント

詳細なドキュメントは [docs/](./docs/) を参照してください。

## ライセンス

[MIT License](./LICENSE)

# Hi Glyph ドキュメント

漢字字形管理システム「Hi Glyph」の技術ドキュメントです。

## 目次

- [セットアップガイド](./setup.md) - 開発環境の構築
- [ユーザーガイド](./user-guide.md) - アプリケーションの使い方
- [API リファレンス](./api-reference.md) - REST API の仕様
- [アーキテクチャ](./architecture.md) - システム構成と技術スタック

## クイックスタート

```bash
# 依存関係のインストール
npm install

# 環境変数の設定
cp .env.example .env

# データベースのセットアップ
npx prisma migrate dev

# 開発サーバーの起動
npm run dev
```

http://localhost:3000 でアクセスできます。

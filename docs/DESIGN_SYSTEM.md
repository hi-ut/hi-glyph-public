# Hi Glyph デザインシステム

このドキュメントは、Hi Glyphアプリケーションのデザインシステムを定義します。
新しいページやコンポーネントを作成する際は、このガイドラインに従ってください。

---

## AI開発者への指示

このプロジェクトでUI/ページを作成・編集する際は、必ずこのデザインシステムに従ってください。

```
新しいページを作成する際は、docs/DESIGN_SYSTEM.md を参照し、
以下のコンポーネントを使用してください：
- PageContainer: ページ全体のラッパー
- PageHeader: ページタイトル（日本語+英語）
- SectionCard: セクションカード
- InfoRow: データ行表示

カラーはSlate系を基調とし、日本語メイン+英語サブのバイリンガル表示にしてください。
```

---

## 基本方針

- **スタイル**: プロフェッショナル・落ち着いた配色
- **言語**: 日本語メイン + 英語サブ（バイリンガル）
- **カラー**: Slate系を基調とする
- **角丸**: `rounded-lg`（小）、`rounded-xl`（中）、`rounded-2xl`（大）

## カラーパレット

### プライマリカラー
- 背景: `bg-slate-50`, `bg-slate-100`
- テキスト: `text-slate-900`（見出し）, `text-slate-600`（本文）, `text-slate-400`（サブテキスト）
- ボーダー: `border-slate-100`, `border-slate-200`

### アクセントカラー
- 青系: `bg-blue-100 text-blue-700`（情報）
- 緑系: `bg-emerald-100 text-emerald-700`, `bg-green-100 text-green-700`（成功・公開）
- 赤系: `bg-red-100 text-red-700`（エラー・管理者）
- 紫系: `bg-violet-100 text-violet-700`（ユーザー）

### ダークセクション（フッター等）
- 背景: `bg-slate-900`
- テキスト: `text-white`, `text-slate-400`

## UIコンポーネント

### 再利用可能コンポーネント

`src/components/ui/` にある共通コンポーネントを使用してください。

```tsx
import { PageContainer, PageHeader, SectionCard, InfoRow } from "@/components/ui";
```

#### PageContainer
ページ全体のラッパー。適切な余白とmax-widthを提供。

```tsx
<PageContainer size="sm">  {/* sm | md | lg | full */}
  {children}
</PageContainer>
```

#### PageHeader
ページタイトル。日本語+英語のバイリンガル表示に対応。

```tsx
<PageHeader
  title="プロフィール"
  titleEn="Profile"
  description="アカウント情報の確認と設定変更"
/>
```

#### SectionCard
セクションを囲むカード。アイコンとタイトル付き。

```tsx
<SectionCard
  title="アカウント情報"
  titleEn="Account Information"
  icon={<span className="text-sm font-bold">人</span>}
>
  {children}
</SectionCard>
```

#### InfoRow
ラベル付きデータ行の表示。

```tsx
<InfoRow
  label="名前"
  labelEn="Name"
  value={userName}
/>
```

## ページ構成パターン

### 標準ページ構成

```tsx
import { PageContainer, PageHeader, SectionCard } from "@/components/ui";

export default function ExamplePage() {
  return (
    <PageContainer size="md">
      <PageHeader
        title="ページタイトル"
        titleEn="Page Title"
        description="説明文"
      />

      <div className="space-y-6">
        <SectionCard title="セクション1" titleEn="Section 1">
          {/* コンテンツ */}
        </SectionCard>

        <SectionCard title="セクション2" titleEn="Section 2">
          {/* コンテンツ */}
        </SectionCard>
      </div>
    </PageContainer>
  );
}
```

## 統計カード

ダッシュボード等で使用する統計表示カード。

```tsx
<div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
  <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
    <p className="text-blue-100 text-sm mb-1">ラベル</p>
    <p className="text-3xl font-bold">{count}</p>
  </div>
</div>
```

## クリック可能なカード

ホバーエフェクト付きのリンクカード。

```tsx
<Link
  href="/path"
  className="group block bg-slate-50 hover:bg-slate-100 rounded-2xl p-6 transition-all hover:shadow-lg"
>
  <div className="flex items-center justify-between mb-4">
    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
      {/* アイコン */}
    </div>
    {/* 矢印アイコン */}
  </div>
  <p className="text-3xl font-bold text-slate-900 mb-1">{value}</p>
  <p className="text-sm text-slate-500">日本語 <span className="text-slate-400">English</span></p>
</Link>
```

## バッジ

ステータスや権限を表示するバッジ。

```tsx
// 公開状態
<span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
  公開
</span>
<span className="bg-slate-200 text-slate-600 text-xs px-2 py-1 rounded-full">
  非公開
</span>

// ユーザー権限
<span className="bg-red-100 text-red-700 text-xs px-2.5 py-0.5 rounded-full font-medium">
  管理者
</span>
```

## ボタン

NextUIの`Button`コンポーネントを使用。

```tsx
import { Button } from "@nextui-org/button";
import { Link } from "@nextui-org/link";

// プライマリボタン
<Button color="primary">送信</Button>

// セカンダリボタン
<Button variant="flat">キャンセル</Button>

// リンクボタン
<Button as={Link} href="/path" variant="bordered">
  詳細を見る
</Button>

// 危険な操作
<Button color="danger">削除</Button>
```

## フォーム

NextUIの`Input`コンポーネントを使用。`variant="bordered"`を推奨。

```tsx
import { Input } from "@nextui-org/input";

<Input
  type="text"
  label="ラベル"
  placeholder="プレースホルダー"
  variant="bordered"
/>
```

## ナビゲーション

### ナビバーのリンク形式

日本語 + 英語サブテキスト。アクティブ状態はbackground色で表現。

```tsx
<Link
  href={link.href}
  className={`px-3 py-2 rounded-lg transition-colors ${
    active
      ? "bg-slate-100 text-slate-900 font-medium"
      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
  }`}
>
  <span className="text-sm">{link.name}</span>
  <span className="text-[10px] text-slate-400 ml-1">{link.nameEn}</span>
</Link>
```

## アイコン

漢字一文字をアイコンとして使用するパターン。

```tsx
<div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center">
  <span className="text-white font-bold">字</span>
</div>
```

使用例:
- 編集: `編`
- 検索: `検`
- 共有: `共`
- 人物: `人`
- 鍵: `鍵`
- 速い: `速`

## レスポンシブデザイン

### ブレークポイント
- `sm:` - 640px以上
- `md:` - 768px以上
- `lg:` - 1024px以上

### グリッド例
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* items */}
</div>
```

## 警告・確認メッセージ

```tsx
<div className="bg-warning/10 border border-warning rounded-lg p-4">
  <p className="text-sm text-center">
    この操作は取り消せません。本当に削除しますか？
  </p>
</div>
```

## 空状態

データがない場合の表示。

```tsx
<div className="text-center py-8">
  <p className="text-slate-500 mb-4">まだ字形がありません</p>
  <Button as={Link} href="/glyphs/add" color="primary" size="sm">
    最初の字形を作成
  </Button>
</div>
```

---

## 更新履歴

- 2024-12-19: 初版作成

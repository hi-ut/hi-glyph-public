# API リファレンス

## 概要

Hi Glyph は REST API を提供しています。すべてのエンドポイントは `/api` 以下にあります。

## 認証

認証が必要なエンドポイントでは、NextAuth.js のセッション Cookie を使用します。

## エンドポイント

### グリフ API

#### グリフ一覧の取得

```
GET /api/glyphs
```

**クエリパラメータ**

| パラメータ | 型 | 説明 |
|-----------|-----|------|
| `skip` | number | スキップする件数（ページネーション） |
| `take` | number | 取得件数（デフォルト: 100） |
| `name_contains` | string | 名前での部分一致検索 |
| `related` | string | 関連漢字でフィルタ |

**レスポンス例**

```json
{
  "glyphs": [
    {
      "id": 1,
      "name": "u4e00",
      "related": "一",
      "data": "2:0:0:10:50:190:50",
      "publicAccess": true,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 100
}
```

---

#### 特定グリフの取得

```
GET /api/glyphs/[glyphName]
```

**レスポンス例**

```json
{
  "id": 1,
  "name": "u4e00",
  "related": "一",
  "data": "2:0:0:10:50:190:50",
  "publicAccess": true,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "imageUrl": "/glyphs/u4e00/image.svg"
}
```

---

### 関連グリフ API

#### キャラクター一覧

```
GET /api/related/characters
```

関連漢字でグループ化されたグリフ一覧を取得します。

---

#### 特定キャラクターのグリフ

```
GET /api/related/characters/[character]
```

指定した漢字に関連するすべてのグリフを取得します。

**例**: `/api/related/characters/一`

---

#### Unicode でのグリフ取得

```
GET /api/related/unicode/[unicode]
```

Unicode コードポイントで関連グリフを取得します。

**例**: `/api/related/unicode/4e00`

---

### 画像 API

#### SVG 画像

```
GET /glyphs/[glyphName]/image.svg
```

グリフを SVG 形式で取得します。

---

#### PNG 画像

```
GET /glyphs/[glyphName]/image12.png   # 12x12 px
GET /glyphs/[glyphName]/image32.png   # 32x32 px
GET /glyphs/[glyphName]/image200.png  # 200x200 px
```

グリフを PNG 形式で取得します。

---

#### プレビュー SVG

```
GET /api/preview_image.svg?data=[KAGE_DATA]
POST /api/preview_image.svg
```

KAGE データから SVG プレビューを生成します。

**POST リクエストボディ**

```json
{
  "data": "2:0:0:10:50:190:50"
}
```

---

### レガシー API

GlyphWiki 互換の API エンドポイントです。

#### ソース取得

```
GET /api/get_source.cgi?name=[glyphName]
```

グリフの KAGE データを取得します。

---

#### 検索

```
GET /api/search4ge.cgi?query=[searchQuery]
```

グリフを検索します。

---

#### グリフ送信

```
POST /api/submit_glyph
```

**リクエストボディ**

```json
{
  "name": "u4e00",
  "related": "一",
  "data": "2:0:0:10:50:190:50"
}
```

---

## エラーレスポンス

エラー時は以下の形式でレスポンスが返されます：

```json
{
  "error": "エラーメッセージ"
}
```

### HTTP ステータスコード

| コード | 説明 |
|--------|------|
| 200 | 成功 |
| 400 | リクエスト不正 |
| 401 | 認証が必要 |
| 403 | 権限なし |
| 404 | リソースが見つからない |
| 500 | サーバーエラー |

---

## KAGE データ形式

グリフデータは KAGE 形式で保存されます。各ストロークは `:` 区切りで、複数のストロークは `$` または改行で区切られます。

```
[ストロークタイプ]:[開始端形状]:[終了端形状]:[x1]:[y1]:[x2]:[y2]:...
```

### ストロークタイプ

| 値 | 説明 |
|----|------|
| 1 | 直線 |
| 2 | 曲線（2点制御） |
| 3 | 曲線（3点制御） |
| 6 | 複曲線 |
| 7 | 縦画 |
| 99 | 参照グリフ |

### 参照グリフの形式

```
99:0:0:[x位置]:[y位置]:[x位置2]:[y位置2]:[参照グリフ名]
```

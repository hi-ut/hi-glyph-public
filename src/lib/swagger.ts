export const openApiSpec = {
  openapi: "3.0.0",
  info: {
    title: "Hi Glyph API",
    version: "1.0.0",
    description: "漢字字形プラットフォーム Hi Glyph の API ドキュメント",
    contact: {
      name: "Hi Glyph Team",
    },
  },
  servers: [
    {
      url: "/api",
      description: "API Server",
    },
  ],
  tags: [
    {
      name: "Glyphs",
      description: "字形データの操作",
    },
    {
      name: "Related",
      description: "関連漢字の操作",
    },
    {
      name: "Images",
      description: "画像生成",
    },
  ],
  paths: {
    "/glyphs": {
      get: {
        tags: ["Glyphs"],
        summary: "字形一覧を取得",
        description: "登録されている字形データの一覧を取得します。ページネーションとフィルタリングに対応しています。",
        parameters: [
          {
            name: "skip",
            in: "query",
            description: "スキップする件数",
            schema: {
              type: "integer",
              default: 0,
            },
          },
          {
            name: "take",
            in: "query",
            description: "取得する件数",
            schema: {
              type: "integer",
              default: 100,
            },
          },
          {
            name: "name_contains",
            in: "query",
            description: "字形名の部分一致検索",
            schema: {
              type: "string",
            },
          },
          {
            name: "related",
            in: "query",
            description: "関連漢字でフィルタリング",
            schema: {
              type: "string",
            },
          },
        ],
        responses: {
          "200": {
            description: "成功",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    path: { type: "string" },
                    search_params: { type: "string" },
                    found: { type: "string" },
                    skip: { type: "string" },
                    take: { type: "string" },
                    results: {
                      type: "array",
                      items: {
                        $ref: "#/components/schemas/GlyphSummary",
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/glyphs/{glyphName}": {
      get: {
        tags: ["Glyphs"],
        summary: "字形の詳細を取得",
        description: "指定した字形名の詳細データを取得します。",
        parameters: [
          {
            name: "glyphName",
            in: "path",
            required: true,
            description: "字形名",
            schema: {
              type: "string",
            },
          },
        ],
        responses: {
          "200": {
            description: "成功",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    path: { type: "string" },
                    glyph: {
                      $ref: "#/components/schemas/GlyphData",
                    },
                    glyph_image: {
                      type: "object",
                      properties: {
                        svg: { type: "string", format: "uri" },
                        png12: { type: "string", format: "uri" },
                        png32: { type: "string", format: "uri" },
                        png200: { type: "string", format: "uri" },
                      },
                    },
                    message: { type: "string" },
                  },
                },
              },
            },
          },
          "404": {
            description: "字形が見つかりません",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    path: { type: "string" },
                    message: { type: "string" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/glyphs/{glyphName}/image.svg": {
      get: {
        tags: ["Images"],
        summary: "SVG画像を取得",
        description: "字形のSVG画像を取得します。",
        parameters: [
          {
            name: "glyphName",
            in: "path",
            required: true,
            description: "字形名",
            schema: {
              type: "string",
            },
          },
        ],
        responses: {
          "200": {
            description: "SVG画像",
            content: {
              "image/svg+xml": {
                schema: {
                  type: "string",
                },
              },
            },
          },
        },
      },
    },
    "/related/characters": {
      get: {
        tags: ["Related"],
        summary: "関連漢字一覧を取得",
        description: "登録されている関連漢字の一覧を取得します。",
        responses: {
          "200": {
            description: "成功",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    path: { type: "string" },
                    characters: {
                      type: "array",
                      items: {
                        type: "string",
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/related/characters/{character}": {
      get: {
        tags: ["Related"],
        summary: "特定の漢字に関連する字形を取得",
        description: "指定した漢字に関連する字形データを取得します。",
        parameters: [
          {
            name: "character",
            in: "path",
            required: true,
            description: "漢字（1文字）",
            schema: {
              type: "string",
            },
          },
        ],
        responses: {
          "200": {
            description: "成功",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    path: { type: "string" },
                    character: { type: "string" },
                    glyphs: {
                      type: "array",
                      items: {
                        $ref: "#/components/schemas/GlyphSummary",
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/preview_image.svg": {
      get: {
        tags: ["Images"],
        summary: "KAGEデータからSVGプレビューを生成",
        description: "KAGEデータを受け取り、SVG画像を生成して返します。",
        parameters: [
          {
            name: "data",
            in: "query",
            required: true,
            description: "KAGEフォーマットのデータ",
            schema: {
              type: "string",
            },
          },
        ],
        responses: {
          "200": {
            description: "SVG画像",
            content: {
              "image/svg+xml": {
                schema: {
                  type: "string",
                },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      GlyphData: {
        type: "object",
        properties: {
          id: {
            type: "integer",
            description: "ID",
          },
          name: {
            type: "string",
            description: "字形名",
          },
          related: {
            type: "string",
            nullable: true,
            description: "関連漢字",
          },
          data: {
            type: "string",
            nullable: true,
            description: "KAGEフォーマットのデータ",
          },
          publicAccess: {
            type: "boolean",
            description: "公開状態",
          },
          createdAt: {
            type: "string",
            format: "date-time",
            description: "作成日時",
          },
          updatedAt: {
            type: "string",
            format: "date-time",
            nullable: true,
            description: "更新日時",
          },
          creatorId: {
            type: "string",
            nullable: true,
            description: "作成者ID",
          },
        },
      },
      GlyphSummary: {
        type: "object",
        properties: {
          name: {
            type: "string",
            description: "字形名",
          },
          related: {
            type: "string",
            nullable: true,
            description: "関連漢字",
          },
          data: {
            type: "string",
            nullable: true,
            description: "KAGEフォーマットのデータ",
          },
          creator: {
            type: "object",
            properties: {
              name: {
                type: "string",
                description: "作成者名",
              },
            },
          },
        },
      },
    },
  },
};

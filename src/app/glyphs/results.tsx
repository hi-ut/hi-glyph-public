"use client";

import { GlyphData } from "@prisma/client";
import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
  getKeyValue,
  SortDescriptor,
} from "@nextui-org/table";

import { Button } from "@nextui-org/button";
import { Link } from "@nextui-org/link";
import { Input } from "@nextui-org/input";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

const columns = [
  {
    key: "svg",
    label: "画像",
  },
  {
    key: "name",
    label: "字形名",
    sortable: true,
  },
  {
    key: "related",
    label: "関連漢字",
    sortable: true,
  },
  {
    key: "publicAccess",
    label: "公開状態",
    sortable: true,
  },
  {
    key: "creator",
    label: "作成者",
    sortable: true,
  },
  {
    key: "actions",
    label: "操作",
  },
];

type GlyphDataWithCreator = GlyphData & {
  creator: { name: string; email: string };
};

function Results({ glyphs }: { glyphs: GlyphDataWithCreator[] }) {
  const router = useRouter();

  const [selectedKeys, setSelectedKeys] = useState<Set<string>>();
  const [isMounted, setIsMounted] = useState(false);
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: "name",
    direction: "ascending",
  });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const renderCell = useCallback(
    (item: GlyphDataWithCreator, columnKey: React.Key) => {
      switch (columnKey) {
        case "name":
          return (
            <Link
              href={`/glyphs/${item.name}`}
              className="font-medium text-slate-900 hover:text-blue-600"
            >
              {item.name}
            </Link>
          );
        case "svg":
          return (
            <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center overflow-hidden">
              <img
                width={32}
                height={32}
                src={`/glyphs/${item.name}/image.svg`}
                alt={`${item.name}`}
                className="object-contain"
              />
            </div>
          );
        case "publicAccess":
          return (
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                item.publicAccess
                  ? "bg-green-100 text-green-700"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {item.publicAccess ? "公開" : "非公開"}
            </span>
          );
        case "creator":
          return (
            <div className="flex flex-col">
              <span className="text-sm text-slate-900">
                {item.creator?.name || "不明"}
              </span>
              <span className="text-xs text-slate-400">
                {item.creator?.email}
              </span>
            </div>
          );
        case "actions":
          return (
            <div className="flex gap-2">
              <Button
                size="sm"
                as={Link}
                href={`/glyphs/${item.name}/edit`}
                variant="flat"
                color="primary"
              >
                編集
              </Button>
              <Button
                size="sm"
                as={Link}
                href={`/glyphs/${item.name}/delete`}
                variant="light"
                color="danger"
              >
                削除
              </Button>
            </div>
          );
        default:
          return getKeyValue(item, columnKey);
      }
    },
    []
  );

  const length = glyphs.length;

  const sortedItems = useMemo(() => {
    return [...glyphs].sort(
      (a: GlyphDataWithCreator, b: GlyphDataWithCreator) => {
        const first = a[
          sortDescriptor.column as keyof GlyphDataWithCreator
        ] as number;
        const second = b[
          sortDescriptor.column as keyof GlyphDataWithCreator
        ] as number;
        const cmp = first < second ? -1 : first > second ? 1 : 0;

        return sortDescriptor.direction === "descending" ? -cmp : cmp;
      }
    );
  }, [sortDescriptor, glyphs]);

  const topContent = useMemo(() => {
    return (
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
        <div className="flex-1 w-full sm:max-w-md">
          <Input
            placeholder="字形名で検索..."
            variant="bordered"
            size="sm"
            classNames={{
              inputWrapper: "bg-white",
            }}
            startContent={
              <svg
                className="w-4 h-4 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            }
          />
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-500">
            {length}件 <span className="text-slate-400">の字形</span>
          </span>
          <Button as={Link} href="/glyphs/add" color="primary" size="sm">
            + 新規作成
          </Button>
        </div>
      </div>
    );
  }, [length]);

  if (!isMounted) {
    return (
      <div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
          <div className="flex-1 w-full sm:max-w-md">
            <Input
              placeholder="字形名で検索..."
              variant="bordered"
              size="sm"
              isDisabled
              classNames={{
                inputWrapper: "bg-white",
              }}
            />
          </div>
          <Button as={Link} href="/glyphs/add" color="primary" size="sm">
            + 新規作成
          </Button>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500">
          読み込み中...
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <Table
        aria-label="字形一覧テーブル"
        topContent={topContent}
        topContentPlacement="outside"
        selectionMode="multiple"
        selectedKeys={selectedKeys}
        onRowAction={(glyphName) => router.push(`/glyphs/${glyphName}`)}
        sortDescriptor={sortDescriptor}
        onSortChange={setSortDescriptor}
        classNames={{
          wrapper: "shadow-none",
          th: "bg-slate-50 text-slate-600 text-xs uppercase tracking-wider",
          td: "py-3",
        }}
      >
        <TableHeader columns={columns}>
          {(column) => (
            <TableColumn key={column.key} allowsSorting={column.sortable}>
              {column.label}
            </TableColumn>
          )}
        </TableHeader>
        <TableBody
          items={sortedItems}
          emptyContent={
            <div className="py-12 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-slate-400">字</span>
              </div>
              <p className="text-slate-500 mb-4">字形が見つかりませんでした</p>
              <Button as={Link} href="/glyphs/add" color="primary" size="sm">
                最初の字形を作成
              </Button>
            </div>
          }
        >
          {(item) => (
            <TableRow
              key={item.name}
              className="hover:bg-slate-50 cursor-pointer"
            >
              {(columnKey) => (
                <TableCell>{renderCell(item, columnKey)}</TableCell>
              )}
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export default Results;

"use client";

import { formActionHandler } from "@/actions/form-action";
import { Input } from "@nextui-org/input";
import { Textarea } from "@nextui-org/input";
import { Button } from "@nextui-org/button";
import { Link } from "@nextui-org/link";
import { useEffect, useState } from "react";
import { Switch } from "@nextui-org/switch";

interface GlyphFromProps {
  type: "create" | "edit";
  name: string;
  related?: string;
  data?: string;
  publicAccess?: boolean;
}

function GlyphForm({
  type,
  name,
  related,
  data,
  publicAccess,
}: GlyphFromProps) {
  data = data?.replaceAll(/\$/g, "\n");
  const [glyphData, setGlyphData] = useState(data);
  const [isPublicAccess, setPublicAccess] = useState(publicAccess);

  useEffect(() => {
    setGlyphData(data);
  }, [data]);

  return (
    <div className="p-6">
      <form className="flex flex-col gap-5" action={formActionHandler}>
        <input type="hidden" name="type" value={type} />

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            字形名 <span className="text-slate-400 text-xs">Glyph Name</span>
          </label>
          <Input
            type="text"
            name="glyphName"
            placeholder="字形名を入力"
            defaultValue={name}
            isReadOnly={type === "edit"}
            variant="bordered"
            classNames={{
              input: "text-slate-900",
              inputWrapper: type === "edit" ? "bg-slate-50" : "",
            }}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            関連漢字 <span className="text-slate-400 text-xs">Related Character</span>
          </label>
          <Input
            type="text"
            name="related"
            placeholder="関連漢字を入力"
            defaultValue={related}
            variant="bordered"
            classNames={{
              input: "text-slate-900",
            }}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            KAGEデータ <span className="text-slate-400 text-xs">KAGE Data</span>
          </label>
          <Textarea
            name="glyphData"
            id="glyphData"
            placeholder="KAGEデータを入力"
            value={glyphData}
            onChange={(e) => {
              setGlyphData(e.target.value);
            }}
            variant="bordered"
            minRows={4}
            classNames={{
              input: "text-slate-900 font-mono text-sm",
            }}
          />
        </div>

        <div className="flex items-center justify-between py-2 px-3 bg-slate-50 rounded-lg">
          <div>
            <p className="text-sm font-medium text-slate-700">
              公開設定 <span className="text-slate-400 text-xs">Visibility</span>
            </p>
            <p className="text-xs text-slate-500">
              {isPublicAccess ? "この字形は公開されています" : "この字形は非公開です"}
            </p>
          </div>
          <input type="hidden" name="publicAccess" value={isPublicAccess ? "on" : "off"} />
          <Switch
            id="publicAccess"
            isSelected={isPublicAccess}
            onValueChange={setPublicAccess}
            color="success"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <Button
            color="primary"
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-700"
          >
            {type === "create" ? "作成" : "更新"}
          </Button>
          <Button
            variant="bordered"
            as={Link}
            href={`/glyphs/${name}`}
            className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-50"
          >
            キャンセル
          </Button>
        </div>
      </form>
    </div>
  );
}

export default GlyphForm;

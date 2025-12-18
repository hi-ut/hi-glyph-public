"use client";

import GlyphForm from "@/components/GlyphForm";
import dynamic from "next/dynamic";
import React, { useState } from "react";

const KageEditor = dynamic(
  () => import("kage-editor-comp").then((mod) => mod.KageEditor),
  { ssr: false }
);

type Props = {
  type: "create" | "edit";
  name?: string;
  related?: string;
  data?: string;
};

// TODO add switch for searching server(local or glyphwiki)

function GlyphEditor(props: Props) {
  const [name, setName] = useState(props.name);
  const [related, setRelated] = useState(props.related);
  const [data, setData] = useState(props.data);

  return (
    <div className="flex">
      <div>
        <GlyphForm
          type={props.type}
          name={name as string}
          related={related as string}
          data={data as string}
        />
      </div>
      <div>
        <KageEditor
          name={name}
          host="https://asia-northeast1-ku6goma.cloudfunctions.net/gwproxy"
          // host={`http://localhost:3000/api`}
          lang="ja"
          data={data}
          onSubmit={setData}
        />
      </div>
    </div>
  );
}

export default GlyphEditor;

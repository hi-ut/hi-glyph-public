"use client";
import GlyphForm from "@/components/GlyphForm";
import GlyphEditorLayout from "@/components/GlyphEditorLayout";
import { useState } from "react";

function EditorComp({
  name,
  related,
  data,
  publicAccess,
}: {
  name: string;
  related: string;
  data: string;
  publicAccess?: boolean;
}) {
  const [glyphData, setGlyphData] = useState(data);

  return (
    <GlyphEditorLayout
      formSection={
        <GlyphForm
          type="edit"
          name={name}
          related={related}
          data={glyphData}
          publicAccess={publicAccess}
        />
      }
      name={name}
      data={data}
      onEditorSubmit={setGlyphData}
      formIcon="編"
    />
  );
}

export default EditorComp;
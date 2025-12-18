"use client";

import { useEffect, useRef, useState } from "react";

interface KageEditorIframeProps {
  name: string;
  data: string;
  onSubmit: (data: string) => void;
}

export default function KageEditorIframe({
  name,
  data,
  onSubmit,
}: KageEditorIframeProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "kage-editor-submit") {
        onSubmit(event.data.data);
      }
      if (event.data?.type === "kage-editor-loaded") {
        setIsLoaded(true);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [onSubmit]);

  // Send initial data to iframe when loaded
  useEffect(() => {
    if (isLoaded && iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        { type: "kage-editor-init", name, data },
        "*"
      );
    }
  }, [isLoaded, name, data]);

  return (
    <div className="relative w-full" style={{ minHeight: "500px" }}>
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-50 rounded-lg">
          <div className="text-slate-500">エディタを読み込み中...</div>
        </div>
      )}
      <iframe
        ref={iframeRef}
        src="/kage-editor.html"
        className="w-full border-0 rounded-lg"
        style={{
          height: "500px",
          opacity: isLoaded ? 1 : 0,
          transition: "opacity 0.3s ease"
        }}
        title="KAGE Editor"
      />
    </div>
  );
}

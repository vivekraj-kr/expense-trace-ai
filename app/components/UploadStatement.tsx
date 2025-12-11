"use client";

import { useState } from "react";

export const UploadStatement = ({ onParsed }: any) => {
  const [file, setFile] = useState<File | null>(null);

  const handleFile = (e: any) => {
    setFile(e.target.files?.[0] ?? null);
  };

  const handleFileupload = async (e: any) => {
    e.preventDefault();
    if (!file) return;
    const buffer = await file.arrayBuffer();
    const base64 = Buffer.from(buffer).toString("base64");

    const res = await fetch("/api/process-statement", {
      method: "POST",
      body: JSON.stringify({ fileBase64: base64 }),
    });

    const json = await res.json();
    console.log(json);
    onParsed(json.transactions || []);
  };

  return (
    <form onSubmit={handleFileupload}>
      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => handleFile(e)}
      />
      <button type="submit">Upload</button>
    </form>
  );
};

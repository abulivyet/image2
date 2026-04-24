"use client";

import { ImagePlus, Trash2, Upload } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

type Props = {
  value?: string;
  onChange: (value?: string) => void;
  hint?: string;
  required?: boolean;
};

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function ImageUpload({ value, onChange, hint, required }: Props) {
  const [error, setError] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const readFile = (file: File) => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError("仅支持 JPG / PNG / WEBP 格式");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("文件不能超过 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const base64 = result.includes(",") ? result.split(",")[1] : result;
      onChange(base64);
      setError("");
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      readFile(file);
    }
  };

  return (
    <div className="space-y-2">
      {!value ? (
        <div
          onDrop={handleDrop}
          onDragOver={(event) => event.preventDefault()}
          onClick={() => fileInputRef.current?.click()}
          className="flex min-h-44 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-4 text-zinc-600 transition hover:border-[#00C27C] hover:bg-white"
        >
          <Upload className="h-6 w-6" />
          <p className="text-sm">点击或拖拽上传图片</p>
          <p className="text-xs text-zinc-500">JPG/PNG/WEBP，最大 5MB</p>
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-xl border border-zinc-200">
          <Image
            src={`data:image/jpeg;base64,${value}`}
            alt="uploaded"
            width={700}
            height={700}
            className="h-52 w-full object-cover"
          />
          <button
            type="button"
            onClick={() => onChange(undefined)}
            className="absolute right-2 top-2 rounded-full bg-black/70 p-2 text-white hover:bg-black"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      )}

      <input
        ref={fileInputRef}
        className="hidden"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        required={required}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) {
            readFile(file);
          }
        }}
      />

      {hint ? (
        <p className="flex items-center gap-1 text-xs text-zinc-500">
          <ImagePlus className="h-3 w-3" />
          {hint}
        </p>
      ) : null}
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}

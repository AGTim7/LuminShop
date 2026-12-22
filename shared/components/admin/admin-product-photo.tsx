"use client";

import Image from "next/image";
import { ImageOff } from "lucide-react";
import { useState } from "react";

export function AdminProductPhoto({ src }: { src?: string }) {
  const [failed, setFailed] = useState<string>();
  if (!src || failed === src) {
    const label = src ? "Фото недоступно" : "Нет фото";
    return (
      <span className="admin-photo admin-photo-empty" role="img" aria-label={label} title={label}>
        <ImageOff aria-hidden="true" />
      </span>
    );
  }
  return (
    <span className="admin-photo">
      <Image
        key={src}
        src={src}
        unoptimized
        width={112}
        height={112}
        alt=""
        referrerPolicy="no-referrer"
        onError={() => setFailed(src)}
      />
    </span>
  );
}

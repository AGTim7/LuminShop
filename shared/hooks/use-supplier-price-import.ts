"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { useRouter } from "next/navigation";
import {
  supplierPriceFileType,
  supplierPriceImportPath,
  supplierPriceMaxBytes,
} from "@/shared/config";
import type { SupplierPriceImportResult } from "@/types";

export function useSupplierPriceImport() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const dragDepth = useRef(0);

  function reset() {
    dragDepth.current = 0;
    setDragging(false);
    setFile(null);
    setError("");
  }

  function selectFile(nextFile: File) {
    setFile(null);
    if (!nextFile.size || !/\.xlsx$/i.test(nextFile.name)) {
      setError("Выберите файл .xlsx.");
      return;
    }
    if (nextFile.size > supplierPriceMaxBytes) {
      setError("Размер файла превышает 4,4 МБ.");
      return;
    }
    setError("");
    setFile(nextFile);
  }

  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    const nextFile = event.currentTarget.files?.[0];
    if (nextFile) selectFile(nextFile);
    event.currentTarget.value = "";
  }

  function onDragEnter(event: DragEvent) {
    if (pending || !event.dataTransfer.types.includes("Files")) return;
    dragDepth.current++;
    setDragging(true);
  }

  function onDragOver(event: DragEvent) {
    event.preventDefault();
    event.dataTransfer.dropEffect = pending ? "none" : "copy";
  }

  function onDragLeave() {
    dragDepth.current = Math.max(0, dragDepth.current - 1);
    if (!dragDepth.current) setDragging(false);
  }

  function onDrop(event: DragEvent) {
    event.preventDefault();
    dragDepth.current = 0;
    setDragging(false);
    if (pending) return;
    const { files } = event.dataTransfer;
    if (files.length === 1) selectFile(files[0]);
    else if (files.length > 1) {
      setFile(null);
      setError("Загрузите один файл за раз.");
    }
  }

  async function upload() {
    if (!file || pending) return;
    setError("");
    setPending(true);
    try {
      const response = await fetch(supplierPriceImportPath, {
        method: "POST",
        headers: { "Content-Type": supplierPriceFileType },
        body: file,
      });
      if (!response.headers.get("content-type")?.includes("application/json")) {
        throw new Error("Сервер не вернул результат загрузки. Попробуйте ещё раз.");
      }
      const payload: SupplierPriceImportResult | { error: string } = await response.json();
      if ("error" in payload) throw new Error(payload.error);
      if (!response.ok) throw new Error("Не удалось обновить цены.");
      if (payload.changed) router.refresh();
      return payload;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Не удалось загрузить прайс.");
    } finally {
      setPending(false);
    }
  }

  return {
    file,
    pending,
    error,
    dragging,
    reset,
    upload,
    onFileChange,
    dropHandlers: { onDragEnter, onDragOver, onDragLeave, onDrop },
  };
}

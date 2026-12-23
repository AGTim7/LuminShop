"use client";

import { Dialog } from "@base-ui/react/dialog";
import { CloudUpload, FileSpreadsheet, X } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { toast } from "react-hot-toast";
import { useSupplierPriceImport } from "@/shared/hooks";
import { AdminButton } from "./admin-button";

const numberFormat = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 1 });

function fileSize(bytes: number) {
  if (bytes >= 1_000_000) return numberFormat.format(bytes / 1_000_000) + " МБ";
  if (bytes >= 1_000) return numberFormat.format(bytes / 1_000) + " КБ";
  return numberFormat.format(bytes) + " Б";
}

export function SupplierPriceImportDialog() {
  const [open, setOpen] = useState(false);
  const portal = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const browseButton = useRef<HTMLButtonElement>(null);
  const { file, pending, error, dragging, reset, upload, onFileChange, dropHandlers } =
    useSupplierPriceImport();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = await upload();
    if (!result) return;

    setOpen(false);
    toast.success(
      <div>
        <strong>{result.changed ? "Цены обновлены" : "Прайс обработан"}</strong>
        <p className="admin-muted">
          Изменились {numberFormat.format(result.changed)} · Без изменений{" "}
          {numberFormat.format(result.unchanged)}
        </p>
        <p className="admin-muted">Пропущено строк {numberFormat.format(result.unmatched)}</p>
      </div>,
      { id: "supplier-price-import" },
    );
  }

  return (
    <div ref={portal} id="supplier-price-import">
      <Dialog.Root
        open={open}
        onOpenChange={(nextOpen, details) => {
          if (pending) {
            details.cancel();
            return;
          }
          if (nextOpen) reset();
          setOpen(nextOpen);
        }}
      >
        <Dialog.Trigger className="admin-button admin-button-secondary">
          <FileSpreadsheet aria-hidden="true" />
          Обновить цены
        </Dialog.Trigger>
        <Dialog.Portal container={portal}>
          <Dialog.Backdrop className="admin-dialog-backdrop" />
          <Dialog.Popup className="admin-dialog" initialFocus={browseButton}>
            <header className="admin-dialog-header">
              <span className="admin-dialog-icon">
                <FileSpreadsheet aria-hidden="true" />
              </span>
              <Dialog.Close
                className="admin-button admin-button-ghost admin-icon-button"
                aria-label="Закрыть"
                disabled={pending}
              >
                <X aria-hidden="true" />
              </Dialog.Close>
              <Dialog.Title>Обновить цены из Excel</Dialog.Title>
              <Dialog.Description className="admin-muted">
                Загрузите сводный прайс-лист с закупочными ценами в долларах.
              </Dialog.Description>
            </header>

            <form onSubmit={submit} className="admin-stack" aria-busy={pending}>
              <input
                ref={input}
                type="file"
                accept=".xlsx"
                name="file"
                hidden
                disabled={pending}
                onChange={onFileChange}
              />
              <button
                ref={browseButton}
                type="button"
                className="admin-file-drop"
                data-dragging={dragging}
                data-selected={Boolean(file)}
                disabled={pending}
                onClick={() => input.current?.click()}
                {...dropHandlers}
              >
                <span className="admin-file-drop-icon">
                  {file ? (
                    <FileSpreadsheet aria-hidden="true" />
                  ) : (
                    <CloudUpload aria-hidden="true" />
                  )}
                </span>
                {file ? (
                  <>
                    <span className="admin-file-drop-name">
                      <strong>{file.name}</strong>
                      <span className="admin-muted">{fileSize(file.size)}</span>
                    </span>
                    <span className="admin-file-drop-action">Заменить</span>
                  </>
                ) : (
                  <span>
                    <strong>Перетащите файл сюда</strong>
                    <span className="admin-muted">
                      или <span className="admin-file-drop-action">выберите файл</span>
                    </span>
                    <span className="admin-muted admin-file-drop-limit">.xlsx до 4,4 МБ</span>
                  </span>
                )}
              </button>
              {error && (
                <p className="admin-danger" role="alert">
                  {error}
                </p>
              )}
              <footer className="admin-dialog-actions">
                <span role="status" className="admin-muted">
                  {pending && "Читаем прайс и пересчитываем цены…"}
                </span>
                <div>
                  <Dialog.Close className="admin-button admin-button-secondary" disabled={pending}>
                    Отмена
                  </Dialog.Close>
                  <AdminButton type="submit" disabled={!file || pending}>
                    {pending ? "Обновляем…" : "Применить цены"}
                  </AdminButton>
                </div>
              </footer>
            </form>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

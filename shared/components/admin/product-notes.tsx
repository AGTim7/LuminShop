import { maxProductNotes } from "@/shared/config";
import { useProductNotes } from "@/shared/hooks";
import type { AdminCatalogOption } from "@/types";

export function ProductNotes({
  options,
  selected,
}: {
  options: AdminCatalogOption[];
  selected: string[];
}) {
  const { labels, notes, chosenNote, setChosenNote, remainingOptions, move, remove, add } =
    useProductNotes(options, selected);

  return (
    <section className="admin-panel admin-stack">
      <h2>Ноты</h2>
      {!notes.length && <p className="admin-muted">Ноты для этой карточки пока не выбраны.</p>}
      {notes.length > 0 && (
        <ol className="tw:grid tw:gap-2">
          {notes.map((id, index) => (
            <li key={id} className="tw:flex tw:flex-wrap tw:items-center tw:gap-2">
              <input type="hidden" name="notes" value={id} />
              <span className="tw:mr-auto">
                {index + 1}. {labels.get(id)}
              </span>
              <button
                type="button"
                className="admin-button admin-button-secondary"
                disabled={index === 0}
                aria-label={`Поднять: ${labels.get(id)}`}
                onClick={() => move(index, -1)}
              >
                ↑
              </button>
              <button
                type="button"
                className="admin-button admin-button-secondary"
                disabled={index === notes.length - 1}
                aria-label={`Опустить: ${labels.get(id)}`}
                onClick={() => move(index, 1)}
              >
                ↓
              </button>
              <button
                type="button"
                className="admin-button admin-button-secondary"
                aria-label={`Убрать: ${labels.get(id)}`}
                onClick={() => remove(id)}
              >
                Убрать
              </button>
            </li>
          ))}
        </ol>
      )}
      {notes.length < maxProductNotes && (
        <div className="admin-toolbar">
          <label className="admin-field">
            Нота из справочника
            <select value={chosenNote} onChange={(event) => setChosenNote(event.target.value)}>
              <option value="">Выберите ноту</option>
              {remainingOptions.map(({ id, name }) => (
                <option value={id} key={id}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className="admin-button admin-button-secondary"
            disabled={!chosenNote}
            onClick={add}
          >
            Добавить ноту
          </button>
        </div>
      )}
    </section>
  );
}

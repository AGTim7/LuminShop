"use client";

import { useState } from "react";
import type { AdminCatalogOption } from "@/types";

export function useProductNotes(options: AdminCatalogOption[], selected: string[]) {
  const labels = new Map(options.map(({ id, name }) => [id, name]));
  const [notes, setNotes] = useState(selected.filter((id) => labels.has(id)));
  const [chosenNote, setChosenNote] = useState("");

  function move(index: number, offset: number) {
    setNotes((previous) => {
      const next = [...previous];
      [next[index], next[index + offset]] = [next[index + offset], next[index]];
      return next;
    });
  }

  function remove(id: string) {
    setNotes((previous) => previous.filter((note) => note !== id));
  }

  function add() {
    setNotes((previous) => [...previous, chosenNote]);
    setChosenNote("");
  }

  const remainingOptions = options.filter(({ id }) => !notes.includes(id));

  return { labels, notes, chosenNote, setChosenNote, remainingOptions, move, remove, add };
}

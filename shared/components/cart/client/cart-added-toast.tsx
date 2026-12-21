"use client";

import Link from "next/link";
import { toast } from "react-hot-toast";

export function showCartAdded(name: string) {
  toast.success(
    ({ id }) => (
      <span>
        {name} добавлен в корзину.{" "}
        <Link
          className="tw:whitespace-nowrap tw:underline tw:underline-offset-4"
          href="/cart/"
          onClick={() => toast.dismiss(id)}
        >
          В корзину
        </Link>
      </span>
    ),
    { id: "cart-add" },
  );
}

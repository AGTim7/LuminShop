import Link from "next/link";

export function CartEmpty() {
  return (
    <div id="cart-empty" className="empty-state">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 7h14l1 14H4L5 7Z" />
        <path d="M8 8V6a4 4 0 0 1 8 0v2" />
      </svg>
      <h2>Здесь начнётся ваша история</h2>
      <p>Добавьте понравившийся аромат из коллекции.</p>
      <Link className="btn" href="/catalog/">
        В каталог
      </Link>
    </div>
  );
}

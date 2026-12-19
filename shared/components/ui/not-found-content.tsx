import Link from "next/link";

export function NotFoundContent() {
  return (
    <main id="main">
      <div className="wrap empty-state">
        <p className="eyebrow">404</p>
        <h1>Эта история ещё не написана</h1>
        <p>Вернитесь в коллекцию и найдите другой аромат.</p>
        <Link className="btn" href="/catalog/">Открыть каталог</Link>
      </div>
    </main>
  );
}

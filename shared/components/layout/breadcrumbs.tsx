import Link from "next/link";

export function Breadcrumbs({ current, items = [] }: {
  current: string; items?: { href: string; label: string }[];
}) {
  return <nav className="breadcrumb" aria-label="Навигационная цепочка">
    <Link href="/">Главная</Link>
    {items.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
    <span aria-current="page">{current}</span>
  </nav>;
}

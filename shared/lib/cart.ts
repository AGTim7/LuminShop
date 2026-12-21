import type { CartLine, Product } from "@/types";

export function cartDetails(cart: CartLine[], products: Product[]) {
  const lines = cart.flatMap((line) => {
    const product = products.find(({ id }) => id === line.productId);
    const offer = product?.volumes.find(({ sku }) => sku === line.sku);
    return product &&
      offer &&
      offer.available !== false &&
      Number.isInteger(line.quantity) &&
      line.quantity > 0
      ? [{ ...line, product, offer }]
      : [];
  });

  const units = lines.reduce((total, line) => total + line.quantity, 0);
  const subtotal = lines.reduce(
    (total, line) => total + (line.offer.price ?? 0) * line.quantity,
    0,
  );
  const unknown = lines.some(({ offer }) => !offer.price);
  return { lines, units, subtotal, unknown };
}

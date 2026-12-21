"use client";

import { useRef, useState, type FormEvent } from "react";
import { createOrder } from "@/app/actions";
import { checkoutLimits, minorUnitsPerRuble } from "@/shared/config";
import { cartDetails } from "@/shared/lib";
import { useShop } from "@/shared/store/shop";
import { useCartProducts } from "./use-cart-products";

export function useCheckout(enabled: boolean) {
  const { cart, products, loading, failed } = useCartProducts();
  const removeSubmitted = useShop((state) => state.removeSubmitted);
  const setQuantity = useShop((state) => state.quantity);
  const [unavailable, setUnavailable] = useState<string[]>([]);
  const [prices, setPrices] = useState<Record<string, number>>({});
  const currentProducts = products.map((product) => ({
    ...product,
    volumes: product.volumes.map((offer) =>
      Object.hasOwn(prices, offer.sku)
        ? { ...offer, price: prices[offer.sku] / minorUnitsPerRuble }
        : offer,
    ),
  }));
  const totals = cartDetails(cart, currentProducts);
  const pricedSkus = new Set(
    totals.lines.filter(({ offer }) => offer.price && offer.price > 0).map(({ sku }) => sku),
  );
  const blocked =
    loading || failed
      ? []
      : cart
          .filter(({ sku }) => !pricedSkus.has(sku) || unavailable.includes(sku))
          .map(({ productId, sku }) => {
            const product = products.find((item) => item.id === productId);
            const offer = product?.volumes.find((item) => item.sku === sku);
            return { sku, name: product?.name ?? sku, label: offer?.label };
          });
  const changed = totals.lines.filter(({ sku }) => Object.hasOwn(prices, sku));
  const active = useRef(false);
  const request = useRef<{ id: string; payload: string } | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [number, setNumber] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const target = event.currentTarget;
    if (
      !enabled ||
      active.current ||
      loading ||
      failed ||
      blocked.length ||
      !totals.units ||
      !target.reportValidity()
    )
      return;

    const fields = new FormData(target);
    const [city, ...addressParts] = String(fields.get("pickupLocation") ?? "").split(",");
    const pickupCity = city.trim();
    const pickupAddress = addressParts.join(",").trim();
    if (
      !pickupCity ||
      !pickupAddress ||
      pickupCity.length > checkoutLimits.pickupCity ||
      pickupAddress.length > checkoutLimits.pickupAddress
    ) {
      setError("Укажите город и полный адрес ПВЗ через запятую.");
      target.querySelector<HTMLInputElement>("#checkout-pickup-location")?.focus();
      return;
    }
    const input = {
      fullName: String(fields.get("fullName") ?? "").trim(),
      phone: String(fields.get("phone") ?? "").trim(),
      receiptEmail: String(fields.get("receiptEmail") ?? "").trim() || undefined,
      pickupCity,
      pickupAddress,
      pickupCode: String(fields.get("pickupCode") ?? "").trim(),
      russianPickup: fields.has("russianPickup"),
      items: totals.lines.map(({ sku, quantity, offer }) => ({
        sku,
        quantity,
        expectedPriceMinor: Math.round(offer.price! * minorUnitsPerRuble),
      })),
    };
    const payload = JSON.stringify({ ...input, items: cart });
    if (request.current?.payload !== payload)
      request.current = { id: crypto.randomUUID(), payload };

    active.current = true;
    setPending(true);
    setError("");
    try {
      const result = await createOrder({ ...input, requestId: request.current.id });
      if (result.ok) {
        setNumber(result.number);
        removeSubmitted(input.items);
      } else {
        setError(result.error);
        if ("review" in result && result.review) {
          setUnavailable((previous) => [
            ...new Set([...previous, ...result.review.unavailableSkus]),
          ]);
          setPrices((previous) => ({
            ...previous,
            ...Object.fromEntries(
              result.review.changedPrices.map(({ sku, priceMinor }) => [sku, priceMinor]),
            ),
          }));
        }
      }
    } catch {
      setError("Не удалось получить ответ. Попробуйте отправить заявку ещё раз.");
    } finally {
      active.current = false;
      setPending(false);
    }
  }

  function removeBlocked(sku: string) {
    setQuantity(sku, 0);
    setUnavailable((previous) => previous.filter((item) => item !== sku));
    setError("");
  }

  return {
    hasItems: cart.length > 0,
    loading,
    failed,
    totals,
    blocked,
    changed,
    pending,
    error,
    number,
    submit,
    removeBlocked,
  };
}

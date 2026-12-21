import type { Offer } from "@/types";

export function highestPricedOffer(offers: Offer[]) {
  return offers.reduce<Offer | undefined>(
    (best, offer) =>
      !best || (offer.price ?? -Infinity) > (best.price ?? -Infinity) ? offer : best,
    undefined,
  );
}

export function isPurchasableOffer(offer: Offer | undefined) {
  return Boolean(offer?.price) && offer?.available !== false;
}

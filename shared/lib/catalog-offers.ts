import type { Offer } from "@/types/models";

export function highestPricedOffer(offers: Offer[]) {
  return offers.reduce<Offer | undefined>((best, offer) =>
    !best || (offer.price ?? -Infinity) > (best.price ?? -Infinity) ? offer : best,
  undefined);
}

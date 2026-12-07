import type { ListingInput } from "./solution";

export const samples: Record<string, ListingInput> = {
  valid: { price: 42000, msrp: 45000, status: "published" },
  belowFloor: { price: 500, msrp: 45000, status: "published" },
  aboveMsrp: { price: 60000, msrp: 45000, status: "published" },
  draftMissingPrice: { status: "draft" },
};

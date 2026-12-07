import type { RawListing } from "./solution";

export const batch: RawListing[] = [
  { vin: "VIN1", price: "32000", dealerCode: "D01" },
  { vin: null, price: "1000", dealerCode: "D01" },
  { vin: "VIN3", price: "not-number", dealerCode: "D02" },
];

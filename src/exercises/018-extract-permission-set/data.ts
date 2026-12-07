import type { JsonObject } from "./solution";

export const vehiclePayload: JsonObject = {
  specs: {
    engine: { hp: 325, torque: 400 },
    dimensions: { length: 210 },
  },
  pricing: {
    tiers: [{ id: "retail", amount: 45999 }, { id: "msrp", amount: 47999 }],
  },
};

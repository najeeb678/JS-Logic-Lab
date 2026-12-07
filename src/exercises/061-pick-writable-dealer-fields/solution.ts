/**
 * TypeScript utility with discriminated union narrowing.
 */
export type Entity =
  | { kind: "vehicle"; vin: string; price: number }
  | { kind: "dealer"; dealerCode: string; name: string }
  | { kind: "unknown"; raw: unknown };

export function pickWritableDealerFields(entity: Entity): string {
  // TODO: Narrow union and return a display label.
  void entity;
  return "";
}

export function isVehicle(entity: Entity): entity is Extract<Entity, { kind: "vehicle" }> {
  return entity.kind === "vehicle";
}

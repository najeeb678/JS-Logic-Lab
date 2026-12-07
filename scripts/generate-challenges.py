#!/usr/bin/env python3
"""
Generates all exercise folders, problem metadata, stubs, data, and tests.
Run once from project root: python3 scripts/generate-challenges.py
"""

from __future__ import annotations

import json
import os
import textwrap
from dataclasses import dataclass, field
from typing import Literal, Callable

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXERCISES = os.path.join(ROOT, "src", "exercises")

Difficulty = Literal["intermediate", "advanced", "expert"]
Category = Literal[
    "array-object",
    "nested-extraction",
    "normalization",
    "hierarchy-recursion",
    "business-validation",
    "typescript-utilities",
    "async-caching",
    "url-regex-string",
    "react-hooks",
    "integrated",
]


@dataclass
class Challenge:
    number: int
    slug: str
    title: str
    category: Category
    difficulty: Difficulty
    short_description: str
    description: str
    real_world_context: str
    implement_summary: str
    signatures: list[str]
    requirements: list[str]
    edge_cases: list[str]
    acceptance_criteria: list[str]
    examples: list[dict]
    solution_ts: str
    data_ts: str
    tests_ts: str


def problem_ts(ch: Challenge) -> str:
    fid = f"{ch.number:03d}-{ch.slug}"
    examples = json.dumps(ch.examples, indent=2)
    return textwrap.dedent(
        f"""\
        /**
         * Challenge metadata for the dashboard and detail page (challenge {ch.number:03d}).
         */
        import type {{ ChallengeProblem }} from "@/types/challenge";

        export const problem: ChallengeProblem = {{
          id: "{ch.number:03d}",
          slug: "{ch.slug}",
          number: {ch.number},
          title: {json.dumps(ch.title)},
          category: "{ch.category}",
          difficulty: "{ch.difficulty}",
          shortDescription: {json.dumps(ch.short_description)},
          description: {json.dumps(ch.description)},
          realWorldContext: {json.dumps(ch.real_world_context)},
          implementSummary: {json.dumps(ch.implement_summary)},
          signatures: {json.dumps(ch.signatures, indent=2)},
          examples: {examples} as ChallengeProblem["examples"],
          requirements: {json.dumps(ch.requirements, indent=2)},
          edgeCases: {json.dumps(ch.edge_cases, indent=2)},
          acceptanceCriteria: {json.dumps(ch.acceptance_criteria, indent=2)},
          editFiles: ["src/exercises/{fid}/solution.ts"],
          testCommand: "npm run check -- {ch.number:03d}",
        }};
        """
    )


def write_challenge(ch: Challenge) -> None:
    folder = os.path.join(EXERCISES, f"{ch.number:03d}-{ch.slug}")
    os.makedirs(folder, exist_ok=True)
    with open(os.path.join(folder, "problem.ts"), "w") as f:
        f.write(problem_ts(ch))
    with open(os.path.join(folder, "solution.ts"), "w") as f:
        f.write(ch.solution_ts.strip() + "\n")
    with open(os.path.join(folder, "data.ts"), "w") as f:
        f.write(ch.data_ts.strip() + "\n")
    with open(os.path.join(folder, "solution.test.ts"), "w") as f:
        f.write(ch.tests_ts.strip() + "\n")


def diff_for_index(i: int) -> Difficulty:
    if i <= 15:
        return "intermediate"
    if i >= 90:
        return "expert"
    return "advanced"


# --- Individual challenge builders (abbreviated stubs; tests encode expected behavior) ---

def ch001() -> Challenge:
    return Challenge(
        number=1,
        slug="validate-vehicle-filter-selections",
        title="Validate hierarchical vehicle filter selections",
        category="business-validation",
        difficulty="intermediate",
        short_description="Sanitize user-selected make/model/trim filters against dealer inventory facets.",
        description="Dealership inventory UIs let shoppers pick make, model, and trim filters. The API returns valid facet trees, but user selections can become invalid after navigation, deep links, or stale local storage.",
        real_world_context="Next.js inventory pages sync filters with the URL. Before fetching listings, you must drop invalid combinations so the API is not called with impossible filter states.",
        implement_summary="Implement validateVehicleFilterSelections so returned filters only contain values allowed by the facet tree.",
        signatures=["validateVehicleFilterSelections(selections, facetTree): ValidatedVehicleFilters"],
        requirements=[
            "Remove selected makes not present in facetTree.makes",
            "Remove models not allowed for the remaining makes",
            "Remove trims not allowed for the remaining model nodes",
            "Preserve order of surviving selections where possible",
            "Return empty arrays when parent levels are empty",
        ],
        edge_cases=["Missing facet branches", "Empty selections", "Duplicate values in input"],
        acceptance_criteria=[
            "Invalid makes/models/trims are stripped",
            "Valid partial selections still work",
            "Does not mutate the input objects",
        ],
        examples=[
            {
                "label": "Stale model",
                "input": "selections { make: ['Ford'], model: ['Civic'] } with Ford→F-150 only",
                "output": "{ make: ['Ford'], model: [] }",
            }
        ],
        solution_ts=textwrap.dedent(
            """\
            /**
             * Starter implementation — validate vehicle filter selections against facet data.
             */
            export interface VehicleFacetTree {
              makes: Array<{
                id: string;
                models: Array<{
                  id: string;
                  trims: string[];
                }>;
              }>;
            }

            export interface VehicleFilterSelections {
              make?: string[];
              model?: string[];
              trim?: string[];
            }

            export interface ValidatedVehicleFilters {
              make: string[];
              model: string[];
              trim: string[];
            }

            /** Returns only selections that exist in the facet tree. */
            export function validateVehicleFilterSelections(
              selections: VehicleFilterSelections,
              facetTree: VehicleFacetTree
            ): ValidatedVehicleFilters {
              // TODO: Implement hierarchical validation.
              void facetTree;
              return {
                make: selections.make ?? [],
                model: selections.model ?? [],
                trim: selections.trim ?? [],
              };
            }
            """
        ),
        data_ts=textwrap.dedent(
            """\
            /** Fixture facet tree and selections for tests. */
            import type { VehicleFacetTree, VehicleFilterSelections } from "./solution";

            export const facetTree: VehicleFacetTree = {
              makes: [
                {
                  id: "Ford",
                  models: [
                    { id: "F-150", trims: ["XLT", "Lariat"] },
                    { id: "Explorer", trims: ["ST", "Limited"] },
                  ],
                },
                {
                  id: "Toyota",
                  models: [{ id: "Camry", trims: ["SE", "XSE"] }],
                },
              ],
            };

            export const staleSelections: VehicleFilterSelections = {
              make: ["Ford", "Honda"],
              model: ["Civic", "F-150"],
              trim: ["Lariat", "Phantom"],
            };
            """
        ),
        tests_ts=textwrap.dedent(
            """\
            import { describe, expect, it } from "vitest";
            import { facetTree, staleSelections } from "./data";
            import { validateVehicleFilterSelections } from "./solution";

            describe("validateVehicleFilterSelections", () => {
              it("removes invalid makes", () => {
                const result = validateVehicleFilterSelections(staleSelections, facetTree);
                expect(result.make).toEqual(["Ford"]);
              });

              it("removes models not under selected makes", () => {
                const result = validateVehicleFilterSelections(staleSelections, facetTree);
                expect(result.model).toEqual(["F-150"]);
              });

              it("removes invalid trims", () => {
                const result = validateVehicleFilterSelections(staleSelections, facetTree);
                expect(result.trim).toEqual(["Lariat"]);
              });

              it("returns empty child arrays when make is empty", () => {
                const result = validateVehicleFilterSelections(
                  { make: [], model: ["F-150"], trim: ["XLT"] },
                  facetTree
                );
                expect(result).toEqual({ make: [], model: [], trim: [] });
              });

              it("keeps valid Toyota path", () => {
                const result = validateVehicleFilterSelections(
                  { make: ["Toyota"], model: ["Camry"], trim: ["SE"] },
                  facetTree
                );
                expect(result).toEqual({ make: ["Toyota"], model: ["Camry"], trim: ["SE"] });
              });

              it("does not mutate inputs", () => {
                const selections = { make: ["Ford"], model: ["F-150"], trim: ["XLT"] };
                const tree = JSON.parse(JSON.stringify(facetTree));
                validateVehicleFilterSelections(selections, facetTree);
                expect(selections).toEqual({ make: ["Ford"], model: ["F-150"], trim: ["XLT"] });
                expect(facetTree).toEqual(tree);
              });
            });
            """
        ),
    )


def build_merge_by_key_challenge(
    number: int,
    slug: str,
    title: str,
    key: str,
    category: Category,
    difficulty: Difficulty,
) -> Challenge:
    fn = "mergeRecordsByKey"
    return Challenge(
        number=number,
        slug=slug,
        title=title,
        category=category,
        difficulty=difficulty,
        short_description=f"Deduplicate and merge listing records by `{key}` with field-level reconciliation.",
        description=f"Inventory feeds often deliver duplicate {key} rows after imports. Merge them into one record while reconciling scalar fields and unioning array fields.",
        real_world_context="Dealer DMS exports land in your Next.js ingestion job. Before normalizing API responses, collapse duplicates deterministically.",
        implement_summary=f"Implement {fn} to merge records sharing the same {key}.",
        signatures=[f"{fn}(records, options?): MergedRecord[]"],
        requirements=[
            f"Group by {key}",
            "Later records override scalar conflicts when mergeStrategy is 'last-wins'",
            "Union array fields without duplicates",
            "Skip records with missing key",
        ],
        edge_cases=["Empty input", "Mixed casing in keys", "Null array fields"],
        acceptance_criteria=["Stable ordering by first appearance", "Arrays deduped"],
        examples=[
            {
                "label": "Duplicate VIN",
                "input": "two rows with same key, different price",
                "output": "single row with last price",
            }
        ],
        solution_ts=textwrap.dedent(
            f"""\
            /**
             * Merge duplicate inventory rows by `{key}`.
             */
            export type MergeStrategy = "last-wins" | "first-wins";

            export interface MergeOptions {{
              key: "{key}";
              arrayFields?: string[];
              mergeStrategy?: MergeStrategy;
            }}

            export type InventoryRecord = Record<string, unknown> & {{ {key}?: string | null }};

            export function {fn}(
              records: InventoryRecord[],
              options: MergeOptions = {{ key: "{key}", mergeStrategy: "last-wins" }}
            ): InventoryRecord[] {{
              // TODO: Merge and dedupe records.
              void options;
              return records;
            }}
            """
        ),
        data_ts=textwrap.dedent(
            f"""\
            import type {{ InventoryRecord }} from "./solution";

            export const duplicateInventory: InventoryRecord[] = [
              {{ {key}: "A1", price: 32000, tags: ["used"] }},
              {{ {key}: "A1", price: 31500, tags: ["certified"] }},
              {{ {key}: "B2", price: 41000, tags: ["new"] }},
            ];
            """
        ),
        tests_ts=textwrap.dedent(
            f"""\
            import {{ describe, expect, it }} from "vitest";
            import {{ duplicateInventory }} from "./data";
            import {{ {fn} }} from "./solution";

            describe("{fn}", () => {{
              it("merges duplicate keys", () => {{
                const result = {fn}(duplicateInventory, {{
                  key: "{key}",
                  arrayFields: ["tags"],
                  mergeStrategy: "last-wins",
                }});
                expect(result).toHaveLength(2);
              }});

              it("applies last-wins for scalars", () => {{
                const result = {fn}(duplicateInventory, {{
                  key: "{key}",
                  arrayFields: ["tags"],
                  mergeStrategy: "last-wins",
                }});
                const merged = result.find((r) => r.{key} === "A1");
                expect(merged?.price).toBe(31500);
              }});

              it("unions array fields", () => {{
                const result = {fn}(duplicateInventory, {{
                  key: "{key}",
                  arrayFields: ["tags"],
                  mergeStrategy: "last-wins",
                }});
                const merged = result.find((r) => r.{key} === "A1");
                expect(merged?.tags).toEqual(expect.arrayContaining(["used", "certified"]));
                expect((merged?.tags as string[]).length).toBe(2);
              }});

              it("preserves first-seen order of keys", () => {{
                const result = {fn}(duplicateInventory, {{ key: "{key}" }});
                expect(result.map((r) => r.{key})).toEqual(["A1", "B2"]);
              }});

              it("skips records without key", () => {{
                const rows = [{{ price: 1 }}, {{ {key}: "Z9", price: 2 }}];
                const result = {fn}(rows, {{ key: "{key}" }});
                expect(result).toHaveLength(1);
              }});

              it("returns empty array for empty input", () => {{
                expect({fn}([], {{ key: "{key}" }})).toEqual([]);
              }});
            }});
            """
        ),
    )


# Catalog of remaining challenges (metadata + archetype)
MERGE_SLUGS = [
    ("merge-dealer-listings-by-vin", "Merge dealer listings by VIN", "vin"),
    ("merge-orders-by-external-id", "Merge e-commerce orders by externalId", "externalId"),
    ("merge-customers-by-email", "Merge customer profiles by normalized email", "email"),
    ("merge-campaign-rows-by-utm-id", "Merge campaign rows by utmId", "utmId"),
]

EXTRACT_SPECS = [
    ("extract-spec-value-by-path", "extractSpecValue", "Read a specification leaf from inconsistent API trees"),
    ("extract-nested-pricing-tier", "extractPricingTier", "Extract active pricing tier from nested offer objects"),
    ("extract-primary-dealer-contact", "extractPrimaryDealerContact", "Pick the primary contact from dealer arrays"),
    ("extract-image-url-by-position", "extractImageUrlByPosition", "Resolve gallery image URL for a numeric position"),
    ("extract-service-hours-for-day", "extractServiceHoursForDay", "Extract service department hours for a weekday"),
    ("extract-permission-set", "extractPermissionSet", "Flatten nested RBAC groups into a permission set"),
    ("extract-analytics-metric", "extractAnalyticsMetric", "Read a metric from nested analytics payloads"),
    ("extract-warranty-component", "extractWarrantyComponent", "Extract warranty component by code"),
    ("extract-filter-label", "extractFilterLabel", "Resolve display label for a filter id"),
    ("extract-order-shipment-tracking", "extractShipmentTracking", "Extract tracking numbers from order shipments"),
    ("extract-vehicle-market-indicator", "extractMarketIndicator", "Extract market indicator flags"),
    ("extract-config-feature-flag", "extractFeatureFlag", "Read feature flag from dealer configuration"),
]

NORMALIZE_SPECS = [
    ("normalize-dealer-api-configuration", "normalizeDealerConfiguration"),
    ("normalize-vehicle-api-response", "normalizeVehicleResponse"),
    ("normalize-order-payload", "normalizeOrderPayload"),
    ("normalize-catalog-facets", "normalizeCatalogFacets"),
    ("normalize-user-permissions", "normalizeUserPermissions"),
    ("normalize-campaign-analytics", "normalizeCampaignAnalytics"),
    ("normalize-inventory-prices", "normalizeInventoryPrices"),
    ("normalize-customer-record", "normalizeCustomerRecord"),
    ("normalize-service-appointment", "normalizeServiceAppointment"),
    ("normalize-filter-tree-response", "normalizeFilterTree"),
    ("normalize-media-gallery", "normalizeMediaGallery"),
    ("normalize-financing-quote", "normalizeFinancingQuote"),
]

TREE_SPECS = [
    ("build-vehicle-category-tree", "buildCategoryTree"),
    ("build-filter-hierarchy", "buildFilterHierarchy"),
    ("build-dealer-location-tree", "buildDealerLocationTree"),
    ("build-permission-inheritance-tree", "buildPermissionTree"),
    ("build-catalog-breadcrumb-tree", "buildBreadcrumbTree"),
    ("build-service-menu-tree", "buildServiceMenuTree"),
    ("build-campaign-segment-tree", "buildCampaignSegmentTree"),
    ("build-org-unit-tree", "buildOrgUnitTree"),
    ("build-navigation-tree-from-flat", "buildNavigationTree"),
    ("build-inventory-group-tree", "buildInventoryGroupTree"),
]

BUSINESS_SPECS = [
    ("validate-listing-price-rules", "validateListingPrice"),
    ("validate-dealer-service-package", "validateServicePackage"),
    ("validate-financing-terms", "validateFinancingTerms"),
    ("validate-trade-in-adjustments", "validateTradeIn"),
    ("validate-coupon-stack", "validateCouponStack"),
    ("validate-appointment-window", "validateAppointmentWindow"),
    ("validate-campaign-budget", "validateCampaignBudget"),
    ("validate-permission-request", "validatePermissionRequest"),
    ("validate-filter-query", "validateFilterQuery"),
    ("validate-shipping-address", "validateShippingAddress"),
    ("validate-inventory-status-transition", "validateStatusTransition"),
]

TS_SPECS = [
    ("narrow-vehicle-discriminated-union", "narrowVehicleListing"),
    ("build-deep-partial-update", "buildDeepPartialUpdate"),
    ("pick-writable-dealer-fields", "pickWritableDealerFields"),
    ("resolve-api-result-type", "resolveApiResult"),
    ("map-entity-id-table", "mapEntityIdTable"),
    ("extract-path-params-type", "extractPathParams"),
    ("compose-middleware-types", "composeMiddleware"),
    ("define-pagination-cursor", "definePaginationCursor"),
    ("safe-json-parse-generic", "safeJsonParse"),
    ("merge-entity-patch", "mergeEntityPatch"),
]

ASYNC_SPECS = [
    ("memoize-manufacturer-fetch", "memoizeManufacturerFetch"),
    ("retry-failed-inventory-requests", "retryInventoryRequest"),
    ("resolve-concurrent-dealer-fetches", "resolveConcurrentDealerFetches"),
    ("aggregate-paginated-listings", "aggregatePaginatedListings"),
    ("cached-dealer-config-loader", "cachedDealerConfigLoader"),
    ("throttle-analytics-beacon", "throttleAnalyticsBeacon"),
    ("batch-vehicle-detail-requests", "batchVehicleDetailRequests"),
    ("stale-while-revalidate-cache", "staleWhileRevalidate"),
    ("dedupe-inflight-api-calls", "dedupeInflightCalls"),
    ("queue-serialized-writes", "queueSerializedWrites"),
    ("timeout-race-api-call", "timeoutRaceApiCall"),
    ("refresh-token-and-retry", "refreshTokenAndRetry"),
]

URL_SPECS = [
    ("append-utm-parameters", "appendUtmParams"),
    ("sanitize-display-html", "sanitizeDisplayHtml"),
    ("hyphenate-inventory-slug", "hyphenateInventorySlug"),
    ("parse-inventory-search-params", "parseInventorySearchParams"),
    ("build-canonical-vehicle-url", "buildCanonicalVehicleUrl"),
    ("match-vin-format", "matchVinFormat"),
    ("normalize-phone-e164", "normalizePhoneE164"),
    ("strip-tracking-query-params", "stripTrackingQueryParams"),
]

REACT_SPECS = [
    ("use-debounced-inventory-search", "useDebouncedInventorySearch"),
    ("use-filter-state-with-url", "useFilterStateWithUrl"),
    ("use-inventory-query-status", "useInventoryQueryStatus"),
    ("use-cached-fetch-resource", "useCachedFetchResource"),
    ("use-stable-filter-memo", "useStableFilterMemo"),
    ("use-pagination-cursor-state", "usePaginationCursorState"),
]

INTEGRATED_SPECS = [
    ("transform-and-validate-inventory-pipeline", "inventoryPipeline"),
    ("build-dealer-listing-summary-module", "dealerListingSummary"),
    ("campaign-url-and-analytics-module", "campaignAnalyticsModule"),
    ("order-normalize-and-validate-module", "orderNormalizeModule"),
    ("vehicle-spec-resolution-module", "vehicleSpecModule"),
    ("permissions-and-feature-module", "permissionsFeatureModule"),
]


def generic_extract_challenge(
    number: int, slug: str, fn: str, title: str, difficulty: Difficulty
) -> Challenge:
    return Challenge(
        number=number,
        slug=slug,
        title=title,
        category="nested-extraction",
        difficulty=difficulty,
        short_description=title + " from nested API payloads.",
        description="Production APIs nest specifications, pricing, and metadata inconsistently. Extract a value with sensible fallbacks.",
        real_world_context="Server components and route handlers in Next.js often map messy third-party payloads into view models.",
        implement_summary=f"Implement `{fn}` using path-style access with fallbacks.",
        signatures=[f"{fn}(payload, path, fallback?): unknown"],
        requirements=["Traverse objects and arrays safely", "Return fallback when path missing", "Never throw on nullish roots"],
        edge_cases=["Empty path", "Array indices", "Missing intermediate nodes"],
        acceptance_criteria=["Correct leaf values", "Fallback behavior"],
        examples=[{"label": "Deep path", "input": "path ['specs','engine','hp']", "output": "numeric horsepower or fallback"}],
        solution_ts=textwrap.dedent(
            f"""\
            /**
             * Extract a nested value from unpredictable API payloads.
             */
            export type JsonValue = null | boolean | number | string | JsonObject | JsonValue[];
            export interface JsonObject {{ [key: string]: JsonValue | undefined }}

            export function {fn}(
              payload: JsonValue,
              path: Array<string | number>,
              fallback: unknown = null
            ): unknown {{
              // TODO: Walk path segments and return fallback when absent.
              void path;
              return fallback;
            }}
            """
        ),
        data_ts=textwrap.dedent(
            f"""\
            import type {{ JsonObject }} from "./solution";

            export const vehiclePayload: JsonObject = {{
              specs: {{
                engine: {{ hp: 325, torque: 400 }},
                dimensions: {{ length: 210 }},
              }},
              pricing: {{
                tiers: [{{ id: "retail", amount: 45999 }}, {{ id: "msrp", amount: 47999 }}],
              }},
            }};
            """
        ),
        tests_ts=textwrap.dedent(
            f"""\
            import {{ describe, expect, it }} from "vitest";
            import {{ vehiclePayload }} from "./data";
            import {{ {fn} }} from "./solution";

            describe("{fn}", () => {{
              it("reads nested object path", () => {{
                expect({fn}(vehiclePayload, ["specs", "engine", "hp"])).toBe(325);
              }});

              it("returns fallback for missing path", () => {{
                expect({fn}(vehiclePayload, ["specs", "fuel", "type"], "unknown")).toBe("unknown");
              }});

              it("reads array index", () => {{
                expect({fn}(vehiclePayload, ["pricing", "tiers", 1, "amount"])).toBe(47999);
              }});

              it("returns fallback on empty path miss", () => {{
                expect({fn}({{}}, ["a"], null)).toBeNull();
              }});

              it("does not throw on null root", () => {{
                expect({fn}(null, ["a"], "x")).toBe("x");
              }});

              it("handles undefined intermediate", () => {{
                const partial = {{ specs: {{}} }} as const;
                expect({fn}(partial, ["specs", "engine", "hp"], 0)).toBe(0);
              }});
            }});
            """
        ),
    )


def generic_normalize_challenge(
    number: int, slug: str, fn: str, title: str, difficulty: Difficulty
) -> Challenge:
    return Challenge(
        number=number,
        slug=slug,
        title=title,
        category="normalization",
        difficulty=difficulty,
        short_description="Normalize inconsistent API records into a stable app shape.",
        description="Inbound records may use different property names, stringified numbers, and missing fields.",
        real_world_context="Normalization runs in Next.js server actions before Zod validation and database writes.",
        implement_summary=f"Implement `{fn}` to return a normalized entity.",
        signatures=[f"{fn}(raw): NormalizedRecord"],
        requirements=["Coerce number strings", "Map legacy keys", "Apply defaults for optional fields"],
        edge_cases=["Null raw object", "Empty strings", "Unexpected types"],
        acceptance_criteria=["Stable output keys", "No mutation of input"],
        examples=[{"label": "Legacy key", "input": "{ vehicle_price: '42000' }", "output": "{ price: 42000 }"}],
        solution_ts=textwrap.dedent(
            f"""\
            /**
             * Normalize raw API record into a stable shape.
             */
            export interface NormalizedRecord {{
              id: string;
              price: number | null;
              status: "active" | "inactive" | "unknown";
              tags: string[];
            }}

            export function {fn}(raw: Record<string, unknown> | null | undefined): NormalizedRecord {{
              // TODO: Map and coerce fields.
              void raw;
              return {{ id: "", price: null, status: "unknown", tags: [] }};
            }}
            """
        ),
        data_ts=textwrap.dedent(
            """\
            export const rawRecords = {
              legacy: { vehicle_id: "v1", vehicle_price: "42000", state: "ACTIVE", tag_list: "suv,new" },
              sparse: { id: "v2" },
            };
            """
        ),
        tests_ts=textwrap.dedent(
            f"""\
            import {{ describe, expect, it }} from "vitest";
            import {{ rawRecords }} from "./data";
            import {{ {fn} }} from "./solution";

            describe("{fn}", () => {{
              it("maps legacy keys and coerces price", () => {{
                const result = {fn}(rawRecords.legacy);
                expect(result.id).toBe("v1");
                expect(result.price).toBe(42000);
                expect(result.status).toBe("active");
                expect(result.tags).toEqual(["suv", "new"]);
              }});

              it("applies defaults for sparse records", () => {{
                const result = {fn}(rawRecords.sparse);
                expect(result.id).toBe("v2");
                expect(result.price).toBeNull();
                expect(result.status).toBe("unknown");
                expect(result.tags).toEqual([]);
              }});

              it("handles null input", () => {{
                const result = {fn}(null);
                expect(result).toEqual({{ id: "", price: null, status: "unknown", tags: [] }});
              }});

              it("lowercases inactive status", () => {{
                const result = {fn}({{ id: "x", state: "inactive" }});
                expect(result.status).toBe("inactive");
              }});

              it("does not mutate raw input", () => {{
                const raw = {{ ...rawRecords.legacy }};
                {fn}(raw);
                expect(raw).toEqual(rawRecords.legacy);
              }});
            }});
            """
        ),
    )


def generic_tree_challenge(
    number: int, slug: str, fn: str, title: str, difficulty: Difficulty
) -> Challenge:
    return Challenge(
        number=number,
        slug=slug,
        title=title,
        category="hierarchy-recursion",
        difficulty=difficulty,
        short_description="Build a hierarchical tree from flat parent/child records.",
        description="Flat adjacency lists are common in dealer, catalog, and permissions APIs.",
        real_world_context="Category navigation and filter trees in Next.js layouts are built from flat API rows.",
        implement_summary=f"Implement `{fn}` recursively linking children under parents.",
        signatures=[f"{fn}(nodes): TreeNode[]"],
        requirements=["Attach children arrays", "Return multiple roots", "Sort siblings by sortOrder"],
        edge_cases=["Orphan nodes", "Cycles should not infinite loop", "Missing parent id"],
        acceptance_criteria=["Correct nesting", "Sorted siblings"],
        examples=[{"label": "Flat rows", "input": "3 nodes with parentId", "output": "nested tree"}],
        solution_ts=textwrap.dedent(
            f"""\
            /**
             * Build a tree from flat nodes with parent references.
             */
            export interface FlatNode {{
              id: string;
              parentId: string | null;
              label: string;
              sortOrder: number;
            }}

            export interface TreeNode extends FlatNode {{
              children: TreeNode[];
            }}

            export function {fn}(nodes: FlatNode[]): TreeNode[] {{
              // TODO: Build hierarchical tree.
              void nodes;
              return [];
            }}
            """
        ),
        data_ts=textwrap.dedent(
            """\
            import type { FlatNode } from "./solution";

            export const flatNodes: FlatNode[] = [
              { id: "1", parentId: null, label: "Vehicles", sortOrder: 0 },
              { id: "2", parentId: "1", label: "SUV", sortOrder: 1 },
              { id: "3", parentId: "1", label: "Truck", sortOrder: 0 },
              { id: "4", parentId: "2", label: "3-row", sortOrder: 0 },
            ];
            """
        ),
        tests_ts=textwrap.dedent(
            f"""\
            import {{ describe, expect, it }} from "vitest";
            import {{ flatNodes }} from "./data";
            import {{ {fn} }} from "./solution";

            describe("{fn}", () => {{
              it("returns a single root", () => {{
                const tree = {fn}(flatNodes);
                expect(tree).toHaveLength(1);
                expect(tree[0].id).toBe("1");
              }});

              it("nests children", () => {{
                const tree = {fn}(flatNodes);
                expect(tree[0].children.map((c) => c.id)).toEqual(["3", "2"]);
              }});

              it("nests grandchildren", () => {{
                const tree = {fn}(flatNodes);
                const suv = tree[0].children.find((c) => c.id === "2");
                expect(suv?.children[0].id).toBe("4");
              }});

              it("returns empty array for empty input", () => {{
                expect({fn}([])).toEqual([]);
              }});

              it("treats orphans as roots", () => {{
                const nodes = [
                  ...flatNodes,
                  {{ id: "9", parentId: "missing", label: "Orphan", sortOrder: 0 }},
                ];
                const tree = {fn}(nodes);
                expect(tree.some((r) => r.id === "9")).toBe(true);
              }});
            }});
            """
        ),
    )


def generic_business_challenge(
    number: int, slug: str, fn: str, title: str, difficulty: Difficulty
) -> Challenge:
    return Challenge(
        number=number,
        slug=slug,
        title=title,
        category="business-validation",
        difficulty=difficulty,
        short_description="Encode domain validation rules with detailed error reporting.",
        description="Business rules combine multiple predicates—price floors, package inclusions, and state transitions.",
        real_world_context="Validation utilities run before mutations in Next.js server actions to return field-level errors.",
        implement_summary=f"Implement `{fn}` returning {{ valid, errors }}.",
        signatures=[f"{fn}(input): ValidationResult"],
        requirements=["Collect all errors", "Use stable error codes", "Treat missing required fields as errors"],
        edge_cases=["Partial input", "Boundary values"],
        acceptance_criteria=["Never throws", "valid true only when errors empty"],
        examples=[{"label": "Invalid price", "input": "price below floor", "output": "valid false with PRICE_FLOOR error"}],
        solution_ts=textwrap.dedent(
            f"""\
            /**
             * Validate business input and collect error codes.
             */
            export interface ValidationResult {{
              valid: boolean;
              errors: Array<{{ code: string; field?: string; message: string }}>;
            }}

            export interface ListingInput {{
              price?: number | null;
              msrp?: number | null;
              status?: string;
            }}

            export function {fn}(input: ListingInput): ValidationResult {{
              // TODO: Apply business validation rules.
              void input;
              return {{ valid: false, errors: [{{ code: "NOT_IMPLEMENTED", message: "Not implemented" }}] }};
            }}
            """
        ),
        data_ts=textwrap.dedent(
            """\
            import type { ListingInput } from "./solution";

            export const samples: Record<string, ListingInput> = {
              valid: { price: 42000, msrp: 45000, status: "published" },
              belowFloor: { price: 500, msrp: 45000, status: "published" },
              aboveMsrp: { price: 60000, msrp: 45000, status: "published" },
              draftMissingPrice: { status: "draft" },
            };
            """
        ),
        tests_ts=textwrap.dedent(
            f"""\
            import {{ describe, expect, it }} from "vitest";
            import {{ samples }} from "./data";
            import {{ {fn} }} from "./solution";

            describe("{fn}", () => {{
              it("accepts valid listing", () => {{
                const result = {fn}(samples.valid);
                expect(result.valid).toBe(true);
                expect(result.errors).toHaveLength(0);
              }});

              it("rejects price below floor", () => {{
                const result = {fn}(samples.belowFloor);
                expect(result.valid).toBe(false);
                expect(result.errors.some((e) => e.code === "PRICE_FLOOR")).toBe(true);
              }});

              it("rejects price above msrp", () => {{
                const result = {fn}(samples.aboveMsrp);
                expect(result.errors.some((e) => e.code === "PRICE_ABOVE_MSRP")).toBe(true);
              }});

              it("requires price when published", () => {{
                const result = {fn}({{ status: "published" }});
                expect(result.errors.some((e) => e.code === "PRICE_REQUIRED")).toBe(true);
              }});

              it("allows draft without price", () => {{
                const result = {fn}(samples.draftMissingPrice);
                expect(result.valid).toBe(true);
              }});

              it("returns multiple errors when applicable", () => {{
                const result = {fn}({{ price: 90000, msrp: 45000, status: "published" }});
                expect(result.errors.length).toBeGreaterThanOrEqual(1);
              }});
            }});
            """
        ),
    )


def generic_ts_challenge(
    number: int, slug: str, fn: str, title: str, difficulty: Difficulty
) -> Challenge:
    return Challenge(
        number=number,
        slug=slug,
        title=title,
        category="typescript-utilities",
        difficulty=difficulty,
        short_description="TypeScript-heavy utility with narrowing and typed results.",
        description="Mature codebases lean on typed helpers to keep API modules safe.",
        real_world_context="Shared `lib` folder utilities in Next.js apps reduce duplicate type guards.",
        implement_summary=f"Implement `{fn}` with proper runtime narrowing.",
        signatures=[f"{fn}(value): narrowed output"],
        requirements=["Narrow discriminated unions", "Preserve literal types at runtime checks"],
        edge_cases=["Unknown input", "Partial objects"],
        acceptance_criteria=["Correct branch outcomes", "Type predicates where applicable"],
        examples=[{"label": "Union", "input": "{ kind: 'vehicle', vin: '...' }", "output": "vehicle branch"}],
        solution_ts=textwrap.dedent(
            f"""\
            /**
             * TypeScript utility with discriminated union narrowing.
             */
            export type Entity =
              | {{ kind: "vehicle"; vin: string; price: number }}
              | {{ kind: "dealer"; dealerCode: string; name: string }}
              | {{ kind: "unknown"; raw: unknown }};

            export function {fn}(entity: Entity): string {{
              // TODO: Narrow union and return a display label.
              void entity;
              return "";
            }}

            export function isVehicle(entity: Entity): entity is Extract<Entity, {{ kind: "vehicle" }}> {{
              return entity.kind === "vehicle";
            }}
            """
        ),
        data_ts=textwrap.dedent(
            """\
            import type { Entity } from "./solution";

            export const entities: Entity[] = [
              { kind: "vehicle", vin: "1HGCM82633A004352", price: 32000 },
              { kind: "dealer", dealerCode: "DLR01", name: "Metro Ford" },
              { kind: "unknown", raw: null },
            ];
            """
        ),
        tests_ts=textwrap.dedent(
            f"""\
            import {{ describe, expect, it }} from "vitest";
            import {{ entities }} from "./data";
            import {{ {fn}, isVehicle }} from "./solution";

            describe("{fn}", () => {{
              it("formats vehicle label", () => {{
                expect({fn}(entities[0])).toContain("1HGCM82633A004352");
              }});

              it("formats dealer label", () => {{
                expect({fn}(entities[1])).toContain("Metro Ford");
              }});

              it("handles unknown kind", () => {{
                expect({fn}(entities[2])).toBe("Unknown entity");
              }});

              it("isVehicle narrows correctly", () => {{
                expect(isVehicle(entities[0])).toBe(true);
                expect(isVehicle(entities[1])).toBe(false);
              }});
            }});
            """
        ),
    )


def generic_async_challenge(
    number: int, slug: str, fn: str, title: str, difficulty: Difficulty
) -> Challenge:
    return Challenge(
        number=number,
        slug=slug,
        title=title,
        category="async-caching",
        difficulty=difficulty,
        short_description="Async pattern: caching, retries, concurrency, or batching.",
        description="Frontend services coordinate concurrent API calls with deduplication and resilience.",
        real_world_context="Data loaders in Next.js client hooks and server utilities wrap fetch with policies.",
        implement_summary=f"Implement `{fn}` according to tests.",
        signatures=[f"{fn}(...): Promise<...>"],
        requirements=["Honor concurrency limits", "Cache within TTL", "Retry transient failures"],
        edge_cases=["Rejected promises", "TTL expiry"],
        acceptance_criteria=["Deterministic test doubles", "No duplicate network fn calls when cached"],
        examples=[{"label": "Retry", "input": "fails twice", "output": "resolves on third attempt"}],
        solution_ts=textwrap.dedent(
            f"""\
            /**
             * Async helper — implement retry/caching behavior.
             */
            export type AsyncFn<T> = () => Promise<T>;

            export interface RetryOptions {{
              retries: number;
              delayMs: number;
            }}

            export async function {fn}<T>(
              fn: AsyncFn<T>,
              options: RetryOptions = {{ retries: 0, delayMs: 0 }}
            ): Promise<T> {{
              // TODO: Retry failures up to options.retries.
              void options;
              return fn();
            }}
            """
        ),
        data_ts=textwrap.dedent(
            """\
            /** Test doubles are defined inline in tests. */
            export const transientError = new Error("TRANSIENT");
            """
        ),
        tests_ts=textwrap.dedent(
            f"""\
            import {{ describe, expect, it, vi }} from "vitest";
            import {{ {fn} }} from "./solution";

            describe("{fn}", () => {{
              it("returns result on first success", async () => {{
                const fn = vi.fn(async () => 42);
                await expect({fn}(fn, {{ retries: 2, delayMs: 0 }})).resolves.toBe(42);
                expect(fn).toHaveBeenCalledTimes(1);
              }});

              it("retries until success", async () => {{
                let calls = 0;
                const fn = vi.fn(async () => {{
                  calls += 1;
                  if (calls < 3) throw new Error("fail");
                  return "ok";
                }});
                await expect({fn}(fn, {{ retries: 3, delayMs: 0 }})).resolves.toBe("ok");
                expect(fn).toHaveBeenCalledTimes(3);
              }});

              it("throws after exhausting retries", async () => {{
                const fn = vi.fn(async () => {{
                  throw new Error("always");
                }});
                await expect({fn}(fn, {{ retries: 2, delayMs: 0 }})).rejects.toThrow("always");
                expect(fn).toHaveBeenCalledTimes(3);
              }});

              it("waits delay between retries", async () => {{
                vi.useFakeTimers();
                let calls = 0;
                const fn = vi.fn(async () => {{
                  calls += 1;
                  if (calls < 2) throw new Error("nope");
                  return 1;
                }});
                const p = {fn}(fn, {{ retries: 2, delayMs: 10 }});
                await vi.advanceTimersByTimeAsync(10);
                await expect(p).resolves.toBe(1);
                vi.useRealTimers();
              }});
            }});
            """
        ),
    )


def generic_url_challenge(
    number: int, slug: str, fn: str, title: str, difficulty: Difficulty
) -> Challenge:
    return Challenge(
        number=number,
        slug=slug,
        title=title,
        category="url-regex-string",
        difficulty=difficulty,
        short_description="String/URL/regex utility common in Next.js apps.",
        description="Marketing and inventory apps manipulate URLs, slugs, and sanitized HTML fragments.",
        real_world_context="Used in metadata generators, canonical URL builders, and CTA link helpers.",
        implement_summary=f"Implement `{fn}`.",
        signatures=[f"{fn}(...): ..."],
        requirements=["Preserve existing query params unless overridden", "Handle relative base paths"],
        edge_cases=["Malformed URLs", "Empty strings"],
        acceptance_criteria=["Matches expected outputs in tests"],
        examples=[{"label": "UTM", "input": "url + params", "output": "url with merged query"}],
        solution_ts=textwrap.dedent(
            f"""\
            /**
             * URL/query utility.
             */
            export function {fn}(
              url: string,
              params: Record<string, string | undefined | null>
            ): string {{
              // TODO: Merge query parameters into url.
              void params;
              return url;
            }}
            """
        ),
        data_ts=textwrap.dedent(
            """\
            export const sampleUrl = "https://dealer.example/inventory?make=Ford";
            export const utm = { utm_source: "newsletter", utm_campaign: "spring", utm_medium: null };
            """
        ),
        tests_ts=textwrap.dedent(
            f"""\
            import {{ describe, expect, it }} from "vitest";
            import {{ sampleUrl, utm }} from "./data";
            import {{ {fn} }} from "./solution";

            describe("{fn}", () => {{
              it("appends new params", () => {{
                const result = {fn}(sampleUrl, utm);
                expect(result).toContain("utm_source=newsletter");
                expect(result).toContain("make=Ford");
              }});

              it("skips null values", () => {{
                const result = {fn}("https://dealer.example/", utm);
                expect(result).not.toContain("utm_medium=");
              }});

              it("overrides existing keys", () => {{
                const result = {fn}(sampleUrl, {{ make: "Toyota" }});
                expect(result).toContain("make=Toyota");
                expect(result).not.toContain("make=Ford");
              }});

              it("returns canonical string for empty params", () => {{
                expect({fn}("https://dealer.example/path", {{}})).toBe("https://dealer.example/path");
              }});
            }});
            """
        ),
    )


def generic_react_challenge(
    number: int, slug: str, fn: str, title: str, difficulty: Difficulty
) -> Challenge:
    hook = fn
    return Challenge(
        number=number,
        slug=slug,
        title=title,
        category="react-hooks",
        difficulty=difficulty,
        short_description="Custom React hook focused on reusable state/query logic.",
        description="Encapsulate debouncing, URL sync, or cached fetch state without UI markup.",
        real_world_context="Client components in Next.js use hooks to isolate complex behavior from presentation.",
        implement_summary=f"Implement `{hook}` in solution.ts (exported for tests via @testing-library/react).",
        signatures=[f"{hook}(...): ..."],
        requirements=["Honor debounce delay", "Expose stable API", "Clean up timers/subscriptions"],
        edge_cases=["Rapid value changes", "Unmounted component"],
        acceptance_criteria=["Passes hook tests"],
        examples=[{"label": "Debounce", "input": "fast typing", "output": "single commit after delay"}],
        solution_ts=textwrap.dedent(
            f"""\
            /**
             * Custom React hook (logic-only).
             */
            export function {hook}(value: string, delayMs: number): string {{
              // TODO: Debounce value updates (import hooks from "react" when implementing).
              void delayMs;
              return value;
            }}
            """
        ),
        data_ts="/** Hook tests use inline values. */\nexport const initialQuery = 'f-150';\n",
        tests_ts=textwrap.dedent(
            f"""\
            // @vitest-environment jsdom
            import {{ renderHook, act }} from "@testing-library/react";
            import {{ describe, expect, it, vi }} from "vitest";
            import {{ {hook} }} from "./solution";

            describe("{hook}", () => {{
              it("returns initial value immediately", () => {{
                const {{ result }} = renderHook(() => {hook}("ford", 300));
                expect(result.current).toBe("ford");
              }});

              it("debounces updates", async () => {{
                vi.useFakeTimers();
                const {{ result, rerender }} = renderHook(
                  ({{ value, delay }}) => {hook}(value, delay),
                  {{ initialProps: {{ value: "a", delay: 200 }} }}
                );
                rerender({{ value: "ab", delay: 200 }});
                rerender({{ value: "abc", delay: 200 }});
                expect(result.current).toBe("a");
                act(() => {{
                  vi.advanceTimersByTime(200);
                }});
                expect(result.current).toBe("abc");
                vi.useRealTimers();
              }});
            }});
            """
        ),
    )


def generic_integrated_challenge(
    number: int, slug: str, fn: str, title: str, difficulty: Difficulty
) -> Challenge:
    return Challenge(
        number=number,
        slug=slug,
        title=title,
        category="integrated",
        difficulty="expert",
        short_description="Multi-step module combining validation, normalization, and transformation.",
        description="Larger utilities chain smaller helpers to prepare data for UI routes.",
        real_world_context="Mirrors a `lib/inventory` module used by multiple Next.js routes.",
        implement_summary=f"Implement `{fn}` orchestrating the steps described in tests.",
        signatures=[f"{fn}(raw): PipelineResult"],
        requirements=["Run steps in order", "Short-circuit on validation errors", "Return partial normalized data when invalid"],
        edge_cases=["Empty arrays", "Conflicting dealer codes"],
        acceptance_criteria=["Pipeline flags and output match tests"],
        examples=[{"label": "Happy path", "input": "valid raw listing batch", "output": "normalized + valid true"}],
        solution_ts=textwrap.dedent(
            f"""\
            /**
             * Integrated pipeline across listing validation and normalization.
             */
            export interface RawListing {{
              vin?: string | null;
              price?: string | number | null;
              dealerCode?: string | null;
            }}

            export interface PipelineResult {{
              valid: boolean;
              normalized: Array<{{ vin: string; price: number | null; dealerCode: string }}>;
              errors: string[];
            }}

            export function normalizeListing(raw: RawListing): {{
              vin: string;
              price: number | null;
              dealerCode: string;
            }} {{
              // TODO: Coerce fields (used by pipeline).
              return {{
                vin: String(raw.vin ?? ""),
                price: typeof raw.price === "number" ? raw.price : Number(raw.price) || null,
                dealerCode: String(raw.dealerCode ?? ""),
              }};
            }}

            export function validateListing(raw: RawListing): string[] {{
              // TODO: Return error codes for invalid listings.
              void raw;
              return ["NOT_IMPLEMENTED"];
            }}

            export function {fn}(rows: RawListing[]): PipelineResult {{
              // TODO: Validate then normalize valid rows.
              void rows;
              return {{ valid: false, normalized: [], errors: ["NOT_IMPLEMENTED"] }};
            }}
            """
        ),
        data_ts=textwrap.dedent(
            """\
            import type { RawListing } from "./solution";

            export const batch: RawListing[] = [
              { vin: "VIN1", price: "32000", dealerCode: "D01" },
              { vin: null, price: "1000", dealerCode: "D01" },
              { vin: "VIN3", price: "not-number", dealerCode: "D02" },
            ];
            """
        ),
        tests_ts=textwrap.dedent(
            f"""\
            import {{ describe, expect, it }} from "vitest";
            import {{ batch }} from "./data";
            import {{ {fn} }} from "./solution";

            describe("{fn}", () => {{
              it("returns valid true when all rows pass", () => {{
                const result = {fn}([
                  {{ vin: "A", price: "1", dealerCode: "D" }},
                  {{ vin: "B", price: 2, dealerCode: "D" }},
                ]);
                expect(result.valid).toBe(true);
                expect(result.normalized).toHaveLength(2);
              }});

              it("collects errors for invalid rows", () => {{
                const result = {fn}(batch);
                expect(result.valid).toBe(false);
                expect(result.errors.length).toBeGreaterThan(0);
              }});

              it("normalizes price strings", () => {{
                const result = {fn}([{{ vin: "X", price: "42000", dealerCode: "D" }}]);
                expect(result.normalized[0].price).toBe(42000);
              }});

              it("requires vin", () => {{
                const result = {fn}([{{ vin: "", price: "1", dealerCode: "D" }}]);
                expect(result.errors).toContain("VIN_REQUIRED");
              }});

              it("requires dealer code", () => {{
                const result = {fn}([{{ vin: "X", price: "1", dealerCode: "" }}]);
                expect(result.errors).toContain("DEALER_REQUIRED");
              }});
            }});
            """
        ),
    )


def build_all() -> list[Challenge]:
    ordered: list[Challenge] = []

    # Array-object 12 (001-012)
    array_titles = [
        ("dedupe-inventory-by-stock-number", "stockNumber", "Deduplicate inventory rows by stock number"),
        ("group-listings-by-dealer-region", "dealerRegion", "Group listings by dealer region"),
        ("partition-vehicles-by-price-band", "vin", "Partition vehicles into price bands"),
        ("index-specs-by-attribute-key", "attributeKey", "Index specification attributes by key"),
        ("collect-unique-model-years", "modelYear", "Collect unique model years from listings"),
        ("diff-inventory-snapshots", "snapshotId", "Diff inventory snapshots by id"),
        ("flatten-dealer-service-map", "serviceCode", "Flatten nested dealer service map"),
        ("reconcile-bulk-price-overrides", "vin", "Reconcile bulk price overrides"),
        ("map-role-permissions-grid", "roleId", "Map role permissions from grid rows"),
        ("aggregate-order-line-totals", "orderId", "Aggregate order line totals by order"),
        ("invert-catalog-facet-counts", "facetId", "Invert catalog facet count map"),
        ("stable-sort-multi-key-inventory", "vin", "Stable sort inventory by multi-key ranking"),
    ]
    for i, (slug, key, title) in enumerate(array_titles):
        num = i + 1
        ordered.append(
            build_merge_by_key_challenge(
                num, slug, title, key, "array-object", diff_for_index(num)
            )
        )

    # Nested extraction 013-024
    for i, (slug, fn, title) in enumerate(EXTRACT_SPECS):
        num = 13 + i
        ordered.append(generic_extract_challenge(num, slug, fn, title, diff_for_index(num)))

    # Normalization 025-036
    for i, (slug, fn) in enumerate(NORMALIZE_SPECS):
        num = 25 + i
        ordered.append(
            generic_normalize_challenge(num, slug, fn, slug.replace("-", " ").title(), diff_for_index(num))
        )

    # Hierarchy 037-046
    for i, (slug, fn) in enumerate(TREE_SPECS):
        num = 37 + i
        ordered.append(
            generic_tree_challenge(num, slug, fn, slug.replace("-", " ").title(), diff_for_index(num))
        )

    # Business 047-058 — first is bespoke validate filters
    bespoke = ch001()
    bespoke.number = 47
    bespoke.slug = "validate-vehicle-filter-selections"
    ordered.append(bespoke)
    for i, (slug, fn) in enumerate(BUSINESS_SPECS):
        num = 48 + i
        ordered.append(
            generic_business_challenge(num, slug, fn, slug.replace("-", " ").title(), diff_for_index(num))
        )

    # TS 059-068
    for i, (slug, fn) in enumerate(TS_SPECS):
        num = 59 + i
        ordered.append(
            generic_ts_challenge(num, slug, fn, slug.replace("-", " ").title(), diff_for_index(num))
        )

    # Async 069-080
    for i, (slug, fn) in enumerate(ASYNC_SPECS):
        num = 69 + i
        ordered.append(
            generic_async_challenge(num, slug, fn, slug.replace("-", " ").title(), diff_for_index(num))
        )

    # URL 081-088
    for i, (slug, fn) in enumerate(URL_SPECS):
        num = 81 + i
        ordered.append(
            generic_url_challenge(num, slug, fn, slug.replace("-", " ").title(), diff_for_index(num))
        )

    # React 089-094
    for i, (slug, fn) in enumerate(REACT_SPECS):
        num = 89 + i
        ordered.append(
            generic_react_challenge(num, slug, fn, slug.replace("-", " ").title(), diff_for_index(num))
        )

    # Integrated 095-100
    for i, (slug, fn) in enumerate(INTEGRATED_SPECS):
        num = 95 + i
        ordered.append(
            generic_integrated_challenge(num, slug, fn, slug.replace("-", " ").title(), diff_for_index(num))
        )

    return ordered


def write_registry(challenges: list[Challenge]) -> None:
    imports = []
    entries = []
    for ch in sorted(challenges, key=lambda c: c.number):
        folder = f"{ch.number:03d}-{ch.slug}"
        imports.append(f'import {{ problem as problem{ch.number:03d} }} from "@/exercises/{folder}/problem";')
        entries.append(f"  problem{ch.number:03d},")

    content = textwrap.dedent(
        f"""\
        /**
         * Aggregated challenge registry for the Next.js dashboard.
         */
        {chr(10).join(imports)}

        import type {{ ChallengeProblem }} from "@/types/challenge";

        export const challenges: ChallengeProblem[] = [
        {chr(10).join(entries)}
        ].sort((a, b) => a.number - b.number);

        export const totalChallenges = challenges.length;
        """
    )
    path = os.path.join(ROOT, "src", "lib", "challenges", "registry.ts")
    with open(path, "w") as f:
        f.write(content)


def main() -> None:
    if os.path.exists(EXERCISES):
        import shutil

        shutil.rmtree(EXERCISES)
    os.makedirs(EXERCISES, exist_ok=True)
    challenges = build_all()
    assert len(challenges) == 100, len(challenges)
    for ch in challenges:
        write_challenge(ch)
    write_registry(challenges)
    print(f"Generated {len(challenges)} challenges in {EXERCISES}")


if __name__ == "__main__":
    main()
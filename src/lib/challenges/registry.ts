        /**
         * Aggregated challenge registry for the Next.js dashboard.
         */
        import { problem as problem001 } from "@/exercises/001-dedupe-inventory-by-stock-number/problem";
import { problem as problem002 } from "@/exercises/002-group-listings-by-dealer-region/problem";
import { problem as problem003 } from "@/exercises/003-partition-vehicles-by-price-band/problem";
import { problem as problem004 } from "@/exercises/004-index-specs-by-attribute-key/problem";
import { problem as problem005 } from "@/exercises/005-collect-unique-model-years/problem";
import { problem as problem006 } from "@/exercises/006-diff-inventory-snapshots/problem";
import { problem as problem007 } from "@/exercises/007-flatten-dealer-service-map/problem";
import { problem as problem008 } from "@/exercises/008-reconcile-bulk-price-overrides/problem";
import { problem as problem009 } from "@/exercises/009-map-role-permissions-grid/problem";
import { problem as problem010 } from "@/exercises/010-aggregate-order-line-totals/problem";
import { problem as problem011 } from "@/exercises/011-invert-catalog-facet-counts/problem";
import { problem as problem012 } from "@/exercises/012-stable-sort-multi-key-inventory/problem";
import { problem as problem013 } from "@/exercises/013-extract-spec-value-by-path/problem";
import { problem as problem014 } from "@/exercises/014-extract-nested-pricing-tier/problem";
import { problem as problem015 } from "@/exercises/015-extract-primary-dealer-contact/problem";
import { problem as problem016 } from "@/exercises/016-extract-image-url-by-position/problem";
import { problem as problem017 } from "@/exercises/017-extract-service-hours-for-day/problem";
import { problem as problem018 } from "@/exercises/018-extract-permission-set/problem";
import { problem as problem019 } from "@/exercises/019-extract-analytics-metric/problem";
import { problem as problem020 } from "@/exercises/020-extract-warranty-component/problem";
import { problem as problem021 } from "@/exercises/021-extract-filter-label/problem";
import { problem as problem022 } from "@/exercises/022-extract-order-shipment-tracking/problem";
import { problem as problem023 } from "@/exercises/023-extract-vehicle-market-indicator/problem";
import { problem as problem024 } from "@/exercises/024-extract-config-feature-flag/problem";
import { problem as problem025 } from "@/exercises/025-normalize-dealer-api-configuration/problem";
import { problem as problem026 } from "@/exercises/026-normalize-vehicle-api-response/problem";
import { problem as problem027 } from "@/exercises/027-normalize-order-payload/problem";
import { problem as problem028 } from "@/exercises/028-normalize-catalog-facets/problem";
import { problem as problem029 } from "@/exercises/029-normalize-user-permissions/problem";
import { problem as problem030 } from "@/exercises/030-normalize-campaign-analytics/problem";
import { problem as problem031 } from "@/exercises/031-normalize-inventory-prices/problem";
import { problem as problem032 } from "@/exercises/032-normalize-customer-record/problem";
import { problem as problem033 } from "@/exercises/033-normalize-service-appointment/problem";
import { problem as problem034 } from "@/exercises/034-normalize-filter-tree-response/problem";
import { problem as problem035 } from "@/exercises/035-normalize-media-gallery/problem";
import { problem as problem036 } from "@/exercises/036-normalize-financing-quote/problem";
import { problem as problem037 } from "@/exercises/037-build-vehicle-category-tree/problem";
import { problem as problem038 } from "@/exercises/038-build-filter-hierarchy/problem";
import { problem as problem039 } from "@/exercises/039-build-dealer-location-tree/problem";
import { problem as problem040 } from "@/exercises/040-build-permission-inheritance-tree/problem";
import { problem as problem041 } from "@/exercises/041-build-catalog-breadcrumb-tree/problem";
import { problem as problem042 } from "@/exercises/042-build-service-menu-tree/problem";
import { problem as problem043 } from "@/exercises/043-build-campaign-segment-tree/problem";
import { problem as problem044 } from "@/exercises/044-build-org-unit-tree/problem";
import { problem as problem045 } from "@/exercises/045-build-navigation-tree-from-flat/problem";
import { problem as problem046 } from "@/exercises/046-build-inventory-group-tree/problem";
import { problem as problem047 } from "@/exercises/047-validate-vehicle-filter-selections/problem";
import { problem as problem048 } from "@/exercises/048-validate-listing-price-rules/problem";
import { problem as problem049 } from "@/exercises/049-validate-dealer-service-package/problem";
import { problem as problem050 } from "@/exercises/050-validate-financing-terms/problem";
import { problem as problem051 } from "@/exercises/051-validate-trade-in-adjustments/problem";
import { problem as problem052 } from "@/exercises/052-validate-coupon-stack/problem";
import { problem as problem053 } from "@/exercises/053-validate-appointment-window/problem";
import { problem as problem054 } from "@/exercises/054-validate-campaign-budget/problem";
import { problem as problem055 } from "@/exercises/055-validate-permission-request/problem";
import { problem as problem056 } from "@/exercises/056-validate-filter-query/problem";
import { problem as problem057 } from "@/exercises/057-validate-shipping-address/problem";
import { problem as problem058 } from "@/exercises/058-validate-inventory-status-transition/problem";
import { problem as problem059 } from "@/exercises/059-narrow-vehicle-discriminated-union/problem";
import { problem as problem060 } from "@/exercises/060-build-deep-partial-update/problem";
import { problem as problem061 } from "@/exercises/061-pick-writable-dealer-fields/problem";
import { problem as problem062 } from "@/exercises/062-resolve-api-result-type/problem";
import { problem as problem063 } from "@/exercises/063-map-entity-id-table/problem";
import { problem as problem064 } from "@/exercises/064-extract-path-params-type/problem";
import { problem as problem065 } from "@/exercises/065-compose-middleware-types/problem";
import { problem as problem066 } from "@/exercises/066-define-pagination-cursor/problem";
import { problem as problem067 } from "@/exercises/067-safe-json-parse-generic/problem";
import { problem as problem068 } from "@/exercises/068-merge-entity-patch/problem";
import { problem as problem069 } from "@/exercises/069-memoize-manufacturer-fetch/problem";
import { problem as problem070 } from "@/exercises/070-retry-failed-inventory-requests/problem";
import { problem as problem071 } from "@/exercises/071-resolve-concurrent-dealer-fetches/problem";
import { problem as problem072 } from "@/exercises/072-aggregate-paginated-listings/problem";
import { problem as problem073 } from "@/exercises/073-cached-dealer-config-loader/problem";
import { problem as problem074 } from "@/exercises/074-throttle-analytics-beacon/problem";
import { problem as problem075 } from "@/exercises/075-batch-vehicle-detail-requests/problem";
import { problem as problem076 } from "@/exercises/076-stale-while-revalidate-cache/problem";
import { problem as problem077 } from "@/exercises/077-dedupe-inflight-api-calls/problem";
import { problem as problem078 } from "@/exercises/078-queue-serialized-writes/problem";
import { problem as problem079 } from "@/exercises/079-timeout-race-api-call/problem";
import { problem as problem080 } from "@/exercises/080-refresh-token-and-retry/problem";
import { problem as problem081 } from "@/exercises/081-append-utm-parameters/problem";
import { problem as problem082 } from "@/exercises/082-sanitize-display-html/problem";
import { problem as problem083 } from "@/exercises/083-hyphenate-inventory-slug/problem";
import { problem as problem084 } from "@/exercises/084-parse-inventory-search-params/problem";
import { problem as problem085 } from "@/exercises/085-build-canonical-vehicle-url/problem";
import { problem as problem086 } from "@/exercises/086-match-vin-format/problem";
import { problem as problem087 } from "@/exercises/087-normalize-phone-e164/problem";
import { problem as problem088 } from "@/exercises/088-strip-tracking-query-params/problem";
import { problem as problem089 } from "@/exercises/089-use-debounced-inventory-search/problem";
import { problem as problem090 } from "@/exercises/090-use-filter-state-with-url/problem";
import { problem as problem091 } from "@/exercises/091-use-inventory-query-status/problem";
import { problem as problem092 } from "@/exercises/092-use-cached-fetch-resource/problem";
import { problem as problem093 } from "@/exercises/093-use-stable-filter-memo/problem";
import { problem as problem094 } from "@/exercises/094-use-pagination-cursor-state/problem";
import { problem as problem095 } from "@/exercises/095-transform-and-validate-inventory-pipeline/problem";
import { problem as problem096 } from "@/exercises/096-build-dealer-listing-summary-module/problem";
import { problem as problem097 } from "@/exercises/097-campaign-url-and-analytics-module/problem";
import { problem as problem098 } from "@/exercises/098-order-normalize-and-validate-module/problem";
import { problem as problem099 } from "@/exercises/099-vehicle-spec-resolution-module/problem";
import { problem as problem100 } from "@/exercises/100-permissions-and-feature-module/problem";

        import type { ChallengeProblem } from "@/types/challenge";

        export const challenges: ChallengeProblem[] = [
          problem001,
  problem002,
  problem003,
  problem004,
  problem005,
  problem006,
  problem007,
  problem008,
  problem009,
  problem010,
  problem011,
  problem012,
  problem013,
  problem014,
  problem015,
  problem016,
  problem017,
  problem018,
  problem019,
  problem020,
  problem021,
  problem022,
  problem023,
  problem024,
  problem025,
  problem026,
  problem027,
  problem028,
  problem029,
  problem030,
  problem031,
  problem032,
  problem033,
  problem034,
  problem035,
  problem036,
  problem037,
  problem038,
  problem039,
  problem040,
  problem041,
  problem042,
  problem043,
  problem044,
  problem045,
  problem046,
  problem047,
  problem048,
  problem049,
  problem050,
  problem051,
  problem052,
  problem053,
  problem054,
  problem055,
  problem056,
  problem057,
  problem058,
  problem059,
  problem060,
  problem061,
  problem062,
  problem063,
  problem064,
  problem065,
  problem066,
  problem067,
  problem068,
  problem069,
  problem070,
  problem071,
  problem072,
  problem073,
  problem074,
  problem075,
  problem076,
  problem077,
  problem078,
  problem079,
  problem080,
  problem081,
  problem082,
  problem083,
  problem084,
  problem085,
  problem086,
  problem087,
  problem088,
  problem089,
  problem090,
  problem091,
  problem092,
  problem093,
  problem094,
  problem095,
  problem096,
  problem097,
  problem098,
  problem099,
  problem100,
        ].sort((a, b) => a.number - b.number);

        export const totalChallenges = challenges.length;

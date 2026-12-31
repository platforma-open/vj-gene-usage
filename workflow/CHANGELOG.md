# @platforma-open/milaboratories.vj-usage.workflow

## 2.7.1

### Patch Changes

- 44e78bf: Memory for the V/J usage calculation scales with the input table size.

## 2.7.0

## 2.6.3

## 2.6.2

## 2.6.1

## 2.6.0

### Minor Changes

- b504391: Update the SDK and accept a subset filter (e.g. a Repertoire Labeling label or Lead Selection picks) with the input dataset. The dataset list is built with buildDatasetOptions (requireEnrichments: false). The subset restricts the clonotypes before usage is computed, so per-sample fractions are relative to the subset. Outputs of a subset run carry pl7.app/inputSubset in their domain and a trace rooted in the subset, so their labels name it; the default subtitle names the subset too. Unfiltered runs are unchanged.

## 2.5.1

### Patch Changes

- 299de3d: Release every package through npm trusted publishing (OIDC) so each package's trusted publisher is used before it expires.

## 2.5.0

### Minor Changes

- 63a47fc: Accept imported (bare) antibody/TCR sets from Import V(D)J Data that carry V and J gene columns; detect paired sets from their chain columns; skip records with a blank gene call

## 2.4.6

### Patch Changes

- 54c79a6: Fix "division with 'String' datatypes is not allowed" when a dataset produces no
  numeric abundance rows.

  The input table was built with `tsvFileBuilder.build()`, which emits an untyped
  TSV, so ptabler let polars infer the column types. An `abundance` column with no
  parseable numeric value in the exported table — an empty join result, or all-null
  abundance — is inferred as `String`, and the per-sample normalisation then failed
  during query planning.

  The table is now built with `buildForPT()`, so column types come from the
  p-column and axis specs instead of inference. This also bumps
  `@platforma-sdk/block-tools` to 2.14.3 to satisfy the CI publication gate.

## 2.4.5

### Patch Changes

- 135171f: Migrate onto the block-tools structurer (full SDK upgrade: model/ui-vue 1.79.14,
  workflow-tengo 6.6.3, tengo-builder 4.0.8) and BlockModelV3.

  Persisted state is preserved via the legacy upgrader. UI bindings move to
  `app.model.data`. The three plot view states, `weightedFlag`, and the derived
  block label are now UI-only and no longer stale the block; only the dataset,
  allele/gene toggle, single-cell chain, and custom block label do. Graphs remain
  the standard `<GraphMaker>` component.

## 2.4.4

### Patch Changes

- f2f0821: Show running state for tables and graphs

## 2.4.3

### Patch Changes

- 81536ef: technical release

## 2.4.2

### Patch Changes

- dca6a16: Support parquet format (update SDK)

## 2.4.1

### Patch Changes

- 9a745e8: technical release
- 83edfdf: technical release
- 59cda2d: technical release
- 3385764: technical release

## 2.4.0

### Minor Changes

- 9932fd6: Use fraction abundance for usage calculation

## 2.3.1

### Patch Changes

- 6d03a5c: Updated SDK.

## 2.3.0

### Minor Changes

- ad82619: Add trace, improve column labels to clarify weighted/unweighted and group by allele or gene

## 2.2.1

### Patch Changes

- cddbb4a: Update SDK and add mem cpu requests

## 2.2.0

### Minor Changes

- 8d95c4b: Refactor to use anchored queries

## 2.1.0

### Minor Changes

- c674b70: Fix: Migrate xsvTableBuilder

## 2.0.2

### Patch Changes

- 85529c8: chore: update deps

## 2.0.1

### Patch Changes

- db48e22: Init
- Updated dependencies [db48e22]
  - @platforma-open/milaboratories.vj-usage.software@2.0.1

## 2.0.0

### Major Changes

- 619231e: Block v2

### Patch Changes

- Updated dependencies [619231e]
  - @platforma-open/milaboratories.vj-usage.software@2.0.0

## 1.1.0

### Minor Changes

- 1d45e7d: Added table and bar plot

### Patch Changes

- Updated dependencies [1d45e7d]
  - @platforma-open/milaboratories.vj-usage.software@1.1.0

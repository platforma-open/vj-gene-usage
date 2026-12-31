# @platforma-open/milaboratories.vj-usage.ui

## 2.7.1

### Patch Changes

- 44e78bf: Memory for the V/J usage calculation scales with the input table size.
- Updated dependencies [44e78bf]
  - @platforma-open/milaboratories.vj-usage.model@2.7.1

## 2.7.0

### Patch Changes

- b8e4b10: Update the Platforma SDK to 1.97.
- Updated dependencies [a3d5bf4]
- Updated dependencies [b8e4b10]
  - @platforma-open/milaboratories.vj-usage.model@2.7.0

## 2.6.3

### Patch Changes

- @platforma-open/milaboratories.vj-usage.model@2.6.3

## 2.6.2

### Patch Changes

- aa61df6: Keep the block subtitle in sync with the chosen input's current label
  - @platforma-open/milaboratories.vj-usage.model@2.6.2

## 2.6.1

### Patch Changes

- aa420bf: Compute the block subtitle without opening the block

  The subtitle shows the dataset's label, written when the user picks a dataset, followed
  by "Allele" or "Gene", computed from the block's settings. It no longer depends on opening
  the block, and opening the block no longer rewrites it. Existing blocks show "Allele" or
  "Gene" alone until the dataset is picked again.

- Updated dependencies [aa420bf]
  - @platforma-open/milaboratories.vj-usage.model@2.6.1

## 2.6.0

### Minor Changes

- b504391: Update the SDK and accept a subset filter (e.g. a Repertoire Labeling label or Lead Selection picks) with the input dataset. The dataset list is built with buildDatasetOptions (requireEnrichments: false). The subset restricts the clonotypes before usage is computed, so per-sample fractions are relative to the subset. Outputs of a subset run carry pl7.app/inputSubset in their domain and a trace rooted in the subset, so their labels name it; the default subtitle names the subset too. Unfiltered runs are unchanged.

### Patch Changes

- Updated dependencies [b504391]
  - @platforma-open/milaboratories.vj-usage.model@2.6.0

## 2.5.1

### Patch Changes

- 299de3d: Release every package through npm trusted publishing (OIDC) so each package's trusted publisher is used before it expires.
- Updated dependencies [299de3d]
  - @platforma-open/milaboratories.vj-usage.model@2.3.1

## 2.5.0

### Minor Changes

- 63a47fc: Accept imported (bare) antibody/TCR sets from Import V(D)J Data that carry V and J gene columns; detect paired sets from their chain columns; skip records with a blank gene call

### Patch Changes

- Updated dependencies [63a47fc]
  - @platforma-open/milaboratories.vj-usage.model@2.3.0

## 2.4.0

### Minor Changes

- 18da745: Fix single-cell TCR chain selector mapping: A/B were swapped for TCRAB and TCRGD. Producers (mixcr-clonotyping, import-vdj-data) assign A to the more diverse chains: Beta and Delta. The selector was running usage on the opposite chain from the one labelled. Existing blocks are relabelled only, the stored chain value is unchanged, so nothing re-runs.

  The selector also lists chains in the classic annotation order again — Alpha/Beta and Gamma/Delta — instead of the value order A/B.

## 2.3.2

### Patch Changes

- 5785e1b: Only offer single-cell chains that actually have columns. The chain selector was
  built from the receptor type alone, so on heavy-chain-only (VHH) single-cell input
  it still offered "Light" — picking it failed the workflow with `expected exactly 1
V gene column for chain, got 0`. A new `availableScChains` model output reports the
  chains present for the selected dataset; the selector now lists only those (and is
  hidden when a single chain leaves nothing to choose).
- Updated dependencies [5785e1b]
  - @platforma-open/milaboratories.vj-usage.model@2.2.1

## 2.3.1

### Patch Changes

- 970dad5: Fix stale graph data-mapping when switching datasets. graph-maker 1.1.222 gated
  its default re-resolution behind a `data-state-key` change, so switching the
  dataset left the previous dataset's columns in the chart as "Inconsistent value"
  with no graph. Bump graph-maker to 1.4.6 (same version other blocks on this SDK
  line use), which re-resolves defaults automatically when the pframe changes.

## 2.3.0

### Minor Changes

- 135171f: Migrate onto the block-tools structurer (full SDK upgrade: model/ui-vue 1.79.14,
  workflow-tengo 6.6.3, tengo-builder 4.0.8) and BlockModelV3.

  Persisted state is preserved via the legacy upgrader. UI bindings move to
  `app.model.data`. The three plot view states, `weightedFlag`, and the derived
  block label are now UI-only and no longer stale the block; only the dataset,
  allele/gene toggle, single-cell chain, and custom block label do. Graphs remain
  the standard `<GraphMaker>` component.

### Patch Changes

- Updated dependencies [135171f]
  - @platforma-open/milaboratories.vj-usage.model@2.2.0

## 2.2.1

### Patch Changes

- ece9ae6: update dependencies
- Updated dependencies [ece9ae6]
  - @platforma-open/milaboratories.vj-usage.model@2.1.7

## 2.2.0

### Minor Changes

- 189b73a: Fix default block label derivation issue

## 2.1.11

### Patch Changes

- a7b6c3c: Improve block subtitle generation, automatically open/close settings tab
- Updated dependencies [a7b6c3c]
  - @platforma-open/milaboratories.vj-usage.model@2.1.6

## 2.1.10

### Patch Changes

- 8d6c7ba: Fix default label rendering

## 2.1.9

### Patch Changes

- 4bd5061: Labels migration

## 2.1.8

### Patch Changes

- 0101c6b: update graph-maker version

## 2.1.7

### Patch Changes

- f2f0821: Show running state for tables and graphs
- Updated dependencies [f2f0821]
  - @platforma-open/milaboratories.vj-usage.model@2.1.5

## 2.1.6

### Patch Changes

- 81536ef: technical release
- Updated dependencies [81536ef]
  - @platforma-open/milaboratories.vj-usage.model@2.1.4

## 2.1.5

### Patch Changes

- 81799c7: update-graph-maker-version

## 2.1.4

### Patch Changes

- 9a745e8: technical release
- 83edfdf: technical release
- 59cda2d: technical release
- 3385764: technical release
- Updated dependencies [9a745e8]
- Updated dependencies [83edfdf]
- Updated dependencies [59cda2d]
- Updated dependencies [3385764]
  - @platforma-open/milaboratories.vj-usage.model@2.1.3

## 2.1.3

### Patch Changes

- Updated dependencies [8498650]
  - @platforma-open/milaboratories.vj-usage.model@2.1.2

## 2.1.2

### Patch Changes

- 6d03a5c: Updated SDK.
- Updated dependencies [6d03a5c]
  - @platforma-open/milaboratories.vj-usage.model@2.1.1

## 2.1.1

### Patch Changes

- aecedce: update graph-maker

## 2.1.0

### Minor Changes

- 8d95c4b: Refactor to use anchored queries

### Patch Changes

- Updated dependencies [8d95c4b]
  - @platforma-open/milaboratories.vj-usage.model@2.1.0

## 2.0.1

### Patch Changes

- db48e22: Init
- Updated dependencies [db48e22]
  - @platforma-open/milaboratories.vj-usage.model@2.0.1

## 2.0.0

### Major Changes

- 619231e: Block v2

### Patch Changes

- Updated dependencies [619231e]
  - @platforma-open/milaboratories.vj-usage.model@2.0.0

## 1.1.0

### Minor Changes

- 1d45e7d: Added table and bar plot

### Patch Changes

- Updated dependencies [1d45e7d]
  - @platforma-open/milaboratories.vj-usage.model@1.1.0

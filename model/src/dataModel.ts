import type { GraphMakerState } from "@milaboratories/graph-maker";
import { DataModelBuilder } from "@platforma-sdk/model";
import { kind } from "@platforma-open/milaboratories.vj-usage.kind";
import type { BlockData, BlockDataV1, LegacyBlockArgs, LegacyUiState } from "./types";

const usagePlot = (title: string, currentTab: GraphMakerState["currentTab"]): GraphMakerState => ({
  title,
  template: "heatmapClustered",
  currentTab,
  layersSettings: { heatmapClustered: { normalizationDirection: null } },
});

/**
 * The state a new block starts in. A block created from params is `applyParams` of these
 * defaults, so `init` never sees the params.
 */
export const initBlockData = (): BlockData => ({
  datasetRef: undefined,
  filterRef: undefined,
  scChain: "A",
  allele: false,
  customBlockLabel: "",
  // The dataset's label comes from the result pool, which `init` cannot reach; the subtitle
  // shows the settings part until the user picks a dataset.
  subtitleLabel: "",
  weightedFlag: true,
  vUsagePlotState: usagePlot("V Usage", "settings"),
  jUsagePlotState: usagePlot("J Usage", null),
  vjUsagePlotState: usagePlot("V/J Usage", null),
});

export const blockDataModel = new DataModelBuilder({ kind })
  .from<BlockDataV1>("v1")
  // V1 split analysis params + block labels across `args`; the three plot states
  // and `weightedFlag` lived under `uiState`. Fold both into unified `data`.
  .upgradeLegacy<LegacyBlockArgs, LegacyUiState>(({ args, uiState }) => {
    const allele = args?.allele ?? false;
    return {
      datasetRef: args?.datasetRef,
      scChain: args?.scChain ?? "A",
      allele,
      defaultBlockLabel: args?.defaultBlockLabel ?? "",
      customBlockLabel: args?.customBlockLabel ?? "",
      weightedFlag: uiState?.weightedFlag ?? true,
      vUsagePlotState: uiState?.vUsagePlotState ?? usagePlot("V Usage", "settings"),
      jUsagePlotState: uiState?.jUsagePlotState ?? usagePlot("J Usage", null),
      vjUsagePlotState: uiState?.vjUsagePlotState ?? usagePlot("V/J Usage", null),
    };
  })
  // The old label mixed the dataset's result-pool label with settings; the settings part is
  // recomputed from data, and the dataset part returns on the next dataset pick.
  .migrate<BlockData>("v2", ({ defaultBlockLabel: _, ...rest }) => ({
    ...rest,
    subtitleLabel: "",
  }))
  .init(() => initBlockData());

import { describe, expect, it } from "vitest";
import { kind } from "@platforma-open/milaboratories.vj-usage.kind";
import { blockDataModel, initBlockData } from "./dataModel";
import { defaultSubtitle } from "./label";
import { applyParams, deriveTemplateParams } from "./templateParams";
import type { BlockData, BlockParams } from "./types";

/** The data a new block gets, as the data model hands it out. */
const defaults = (): BlockData => blockDataModel.getDefaultData().data;

/** Params as the block receives them: they cross a JSON boundary, which drops undefined keys. */
const viaJson = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

/**
 * The three steps a project template actually takes between two blocks: the source block's
 * state is projected out, the file's params are read back by the kind, and the new block is
 * initialised from them. Anything one of the three drops is a setting the user has to make
 * again.
 */
const roundTrip = (data: BlockData): BlockData =>
  applyParams(defaults(), kind.parseInitializationParams(viaJson(deriveTemplateParams(data))));

const usagePlot = (title: string, currentTab: "settings" | null) => ({
  title,
  template: "heatmapClustered" as const,
  currentTab,
  layersSettings: { heatmapClustered: { normalizationDirection: null } },
});

const CONFIGURED: BlockData = {
  datasetRef: { __isRef: true, blockId: "b1", name: "pf/dataset" },
  filterRef: { __isRef: true, blockId: "b2", name: "labels.igg" },
  scChain: "B",
  allele: true,
  customBlockLabel: "run 7",
  subtitleLabel: "Donor 3",
  weightedFlag: false,
  vUsagePlotState: usagePlot("moved", null),
  jUsagePlotState: usagePlot("moved", "settings"),
  vjUsagePlotState: usagePlot("moved", "settings"),
};

describe("export -> apply", () => {
  it("carries every field a user set", () => {
    const seeded = roundTrip(CONFIGURED);

    expect(seeded.datasetRef).toEqual(CONFIGURED.datasetRef);
    expect(seeded.filterRef).toEqual(CONFIGURED.filterRef);
    expect(seeded.scChain).toBe(CONFIGURED.scChain);
    expect(seeded.allele).toBe(CONFIGURED.allele);
    expect(seeded.weightedFlag).toBe(CONFIGURED.weightedFlag);
    expect(seeded.customBlockLabel).toBe(CONFIGURED.customBlockLabel);
  });

  it("is stable: seeding from the seeded block changes nothing", () => {
    const once = roundTrip(CONFIGURED);
    expect(roundTrip(once)).toEqual(once);
  });

  // `allele: false`, `weightedFlag: false` and an empty subtitle are the values a `??` default
  // would silently overwrite on the way back in. All three are ordinary states — usage starts
  // per gene, the plots start weighted, the subtitle starts empty — so the projection has to
  // return them unchanged.
  it("carries the falsy values a default would swallow", () => {
    const seeded = roundTrip({
      ...CONFIGURED,
      allele: false,
      weightedFlag: false,
      customBlockLabel: "",
    });

    expect(seeded.allele).toBe(false);
    expect(seeded.weightedFlag).toBe(false);
    expect(seeded.customBlockLabel).toBe("");
  });

  it("survives a half-configured block, which the panel reaches and the projection must return", () => {
    const seeded = roundTrip({ ...CONFIGURED, datasetRef: undefined, customBlockLabel: "" });

    expect(seeded.datasetRef).toBeUndefined();
    expect(seeded.scChain).toBe(CONFIGURED.scChain);
    expect(seeded.allele).toBe(CONFIGURED.allele);
  });

  it("seeds a block with no params at all from the defaults", () => {
    const fresh = defaults();

    expect(fresh.datasetRef).toBeUndefined();
    expect(fresh.scChain).toBe("A");
    expect(fresh.allele).toBe(false);
    expect(fresh.weightedFlag).toBe(true);
    expect(fresh.customBlockLabel).toBe("");
  });

  it("leaves the dataset's label out, so the subtitle shows the settings part until a pick", () => {
    // The dataset's label comes from the source project's result pool; the seeded block gets it
    // back only when the user picks a dataset.
    const seeded = roundTrip(CONFIGURED);

    expect(seeded.subtitleLabel).toBe("");
    expect(defaultSubtitle(seeded)).toBe("Allele");
    expect(defaultSubtitle(roundTrip({ ...CONFIGURED, allele: false }))).toBe("Gene");
  });

  it("resets the plot view state rather than carrying it", () => {
    const seeded = roundTrip(CONFIGURED);

    expect(seeded.vUsagePlotState.title).toBe("V Usage");
    expect(seeded.vUsagePlotState.currentTab).toBe("settings");
    expect(seeded.jUsagePlotState.title).toBe("J Usage");
    expect(seeded.jUsagePlotState.currentTab).toBeNull();
    expect(seeded.vjUsagePlotState.currentTab).toBeNull();
  });
});

const DATASET = { __isRef: true, blockId: "b1", name: "pf/dataset" } as const;
const OTHER_DATASET = { __isRef: true, blockId: "b3", name: "pf/dataset" } as const;
const SUBSET = { __isRef: true, blockId: "b2", name: "labels.igg" } as const;

const DATA: Record<string, BlockData> = {
  defaults: defaults(),
  configured: CONFIGURED,
  "half-configured": { ...CONFIGURED, datasetRef: undefined, filterRef: undefined },
  "falsy values": { ...CONFIGURED, allele: false, weightedFlag: false, customBlockLabel: "" },
};

const PARAMS: Record<string, BlockParams> = {
  empty: {},
  "dataset only": { datasetRef: DATASET },
  full: {
    datasetRef: OTHER_DATASET,
    filterRef: SUBSET,
    scChain: "B",
    allele: true,
    weightedFlag: false,
    customBlockLabel: "run 8",
  },
  "falsy values": { datasetRef: DATASET, allele: false, weightedFlag: false, customBlockLabel: "" },
};

describe("applyParams(d, templateParams(d)) is d", () => {
  for (const [name, data] of Object.entries(DATA)) {
    it(name, () => {
      expect(applyParams(data, viaJson(deriveTemplateParams(data)))).toStrictEqual(data);
    });
  }
});

describe("templateParams(applyParams(d, p)) does not depend on d", () => {
  for (const [paramsName, params] of Object.entries(PARAMS)) {
    for (const [dataName, data] of Object.entries(DATA)) {
      it(`${paramsName} onto ${dataName}`, () => {
        expect(viaJson(deriveTemplateParams(applyParams(data, viaJson(params))))).toEqual(
          viaJson(deriveTemplateParams(applyParams(defaults(), viaJson(params)))),
        );
      });
    }
  }
});

describe("applyParams", () => {
  // What `init(params)` built before the block declared `applyParams`.
  it("onto the defaults, gives what a block created from the params got before", () => {
    expect(applyParams(defaults(), viaJson(PARAMS.full))).toStrictEqual({
      ...initBlockData(),
      datasetRef: OTHER_DATASET,
      filterRef: SUBSET,
      scChain: "B",
      allele: true,
      weightedFlag: false,
      customBlockLabel: "run 8",
    });
    expect(applyParams(defaults(), viaJson(PARAMS.empty))).toStrictEqual(initBlockData());
  });

  it("writes the defaults for params that are absent, not the values data had", () => {
    const applied = applyParams(CONFIGURED, viaJson(PARAMS.empty));

    expect(applied.datasetRef).toBeUndefined();
    expect(applied.filterRef).toBeUndefined();
    expect(applied.scChain).toBe("A");
    expect(applied.allele).toBe(false);
    expect(applied.weightedFlag).toBe(true);
    expect(applied.customBlockLabel).toBe("");
  });

  it("keeps the plot view state", () => {
    const applied = applyParams(CONFIGURED, viaJson(PARAMS.full));

    expect(applied.vUsagePlotState).toStrictEqual(CONFIGURED.vUsagePlotState);
    expect(applied.jUsagePlotState).toStrictEqual(CONFIGURED.jUsagePlotState);
    expect(applied.vjUsagePlotState).toStrictEqual(CONFIGURED.vjUsagePlotState);
  });

  it("keeps the subtitle label while the dataset and subset stay the same", () => {
    const applied = applyParams(CONFIGURED, viaJson({ ...PARAMS.full, ...sameInput() }));

    expect(applied.subtitleLabel).toBe(CONFIGURED.subtitleLabel);
  });

  it("clears the subtitle label when the dataset or the subset changes", () => {
    expect(applyParams(CONFIGURED, viaJson(PARAMS.full)).subtitleLabel).toBe("");
    expect(
      applyParams(CONFIGURED, viaJson({ ...sameInput(), filterRef: undefined })).subtitleLabel,
    ).toBe("");
  });
});

function sameInput(): BlockParams {
  return { datasetRef: CONFIGURED.datasetRef, filterRef: CONFIGURED.filterRef };
}

import type { BlockParams } from "@platforma-open/milaboratories.vj-usage.kind";
import type { PlRef } from "@platforma-sdk/model";
import { plRefsEqual } from "@platforma-sdk/model";
import { initBlockData } from "./dataModel";
import type { BlockData } from "./types";

/**
 * The params a project exported as a template hands the block it seeds — the inverse of
 * `applyParams` over every field a user sets by hand.
 *
 * `subtitleLabel` does not travel: it is the dataset's label as the source project's result pool
 * shows it, a display cache rather than a setting. The seeded block shows the settings part of
 * the subtitle until the user picks a dataset.
 *
 * The three graph-maker states do not travel either: they are the plotting component's own view
 * state, and a template pinning them would be pinning a camera position rather than an analysis.
 */
export function deriveTemplateParams(data: BlockData): BlockParams {
  return {
    datasetRef: data.datasetRef,
    filterRef: data.filterRef,
    scChain: data.scChain,
    allele: data.allele,
    weightedFlag: data.weightedFlag,
    customBlockLabel: data.customBlockLabel,
  };
}

/**
 * Puts the params onto `data`. Every param is written, and an absent one is the default a new
 * block starts with, not the value `data` had.
 *
 * The plot states are kept: they are view state the params do not describe, and picking another
 * dataset in the UI keeps them too. `subtitleLabel` is kept while the dataset and subset stay the
 * same; when either changes it is cleared, as the old label names the old input. The UI writes
 * the new one from the result pool when the block is opened.
 */
export function applyParams(data: BlockData, params: BlockParams): BlockData {
  const sameInput =
    sameRef(data.datasetRef, params.datasetRef) && sameRef(data.filterRef, params.filterRef);
  return {
    ...data,
    datasetRef: params.datasetRef,
    filterRef: params.filterRef,
    scChain: params.scChain ?? DEFAULTS.scChain,
    allele: params.allele ?? DEFAULTS.allele,
    weightedFlag: params.weightedFlag ?? DEFAULTS.weightedFlag,
    customBlockLabel: params.customBlockLabel ?? DEFAULTS.customBlockLabel,
    subtitleLabel: sameInput ? data.subtitleLabel : DEFAULTS.subtitleLabel,
  };
}

// Internals

const DEFAULTS = initBlockData();

function sameRef(a: PlRef | undefined, b: PlRef | undefined): boolean {
  if (a === undefined || b === undefined) return a === b;
  return plRefsEqual(a, b, true);
}

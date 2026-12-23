import { ML, awaitStableState, tplTest } from "@platforma-sdk/test";
import { deepStrictEqual } from "node:assert";

const sample = { name: "pl7.app/sampleId", type: "String" };
const key = { name: "pl7.app/vdj/clonotypeKey", type: "String" };
const gene = { kind: "PColumn", valueType: "String", axesSpec: [key] };
const specs = {
  abundance: {
    kind: "PColumn",
    name: "pl7.app/vdj/readCount",
    valueType: "Int",
    axesSpec: [sample, key],
  },
  subset: { ...gene, name: "test/subset" },
  vGene: { ...gene, name: "test/v" },
  jGene: { ...gene, name: "test/j" },
};

tplTest.skipIf(!process.env.PL_ADDRESS)(
  "usage exports preserve the typed TSV and filtered Parquet rows",
  { timeout: 360000 },
  async ({ helper, driverKit }) => {
    const result = await helper.renderTemplate(
      false,
      { type: "from-file", path: "../workflow/dist/tengo/tpl/test.export-usage.test.plj.gz" },
      ["original", "current", "filteredOriginal", "filteredCurrent"],
      (tx) => {
        const column = (keyLength: number, data: Record<string, number | string>) => {
          const ref = tx.createStruct(
            { name: "PColumnData/Json", version: "1" },
            JSON.stringify({ keyLength, data }),
          );
          tx.lockInputs(ref);
          return ref;
        };
        return {
          specs: tx.createValue(ML.Pl.JsonObject, JSON.stringify(specs)),
          abundance: column(2, {
            '["01","k1"]': 10,
            '["01","k2"]': 5,
            '["02","k2"]': 3,
            '["02","k3"]': 7,
          }),
          subset: column(1, { '["k1"]': "a", '["k2"]': "b" }),
          vGene: column(1, { '["k1"]': "a", '["k2"]': "b", '["k3"]': "c" }),
          jGene: column(1, { '["k1"]': "x", '["k2"]': "y" }),
        };
      },
    );
    for (const output of ["original", "current", "filteredOriginal", "filteredCurrent"] as const) {
      const handle = await awaitStableState(
        result.computeOutput(output, (acc, ctx) =>
          acc ? driverKit.blobDriver.getOnDemandBlob(acc.persist(), ctx).handle : undefined,
        ),
        300000,
      );
      const [header, ...rows] = (await driverKit.blobDriver.getContent(handle!))
        .toString()
        .replace(/\r?\n$/, "")
        .split("\n");
      if (output.startsWith("filtered")) {
        deepStrictEqual(
          [header, ...rows.sort()],
          [
            "sample\tclonotypeKey\tabundance\tvGene\tjGene",
            "01\tk1\t10\ta\tx",
            "01\tk2\t5\tb\ty",
            "02\tk2\t3\tb\ty",
          ],
        );
        continue;
      }
      deepStrictEqual(
        [header, ...rows.sort()],
        [
          "clonotypeKey\tsample\tvGene\tjGene\tabundance",
          "k1\t01\ta\tx\t10",
          "k2\t01\tb\ty\t5",
          "k2\t02\tb\ty\t3",
          "k3\t02\tc\t%%NA%%\t7",
        ],
      );
    }
  },
);

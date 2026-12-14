import assert from "node:assert";
import {validateData} from "./utils.js";
import {fileURLToPath} from "url";
import path from "path";

/* eslint-disable no-undef */
// We disable the no-undef rule because it gets triggered by describe and it.

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// This includes the shapes, vocabulary, and instances.
const shapesPath = path.resolve(__dirname, "../build/merged.jsonld");

describe("dummy", function () {
  it("dataset.jsonld", async function () {
    const report = await validateData({
      dataPath: path.resolve(__dirname, "dataset.jsonld"),
      shapesPath
    });

    if (!report.conforms) {
      for (const result of report.results) {
        // See https://www.w3.org/TR/shacl/#results-validation-result for details
        // about each property
        console.log(result.message);
        console.log(result.path);
        console.log(result.focusNode);
        console.log(result.severity);
        console.log(result.sourceConstraintComponent);
        console.log(result.sourceShape);
      }
    }

    assert.ok(report.conforms);
  });
});

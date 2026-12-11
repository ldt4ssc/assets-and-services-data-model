import assert from "node:assert";
import {validateData} from "./utils.js";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const shapesPath = path.resolve(__dirname, "../build/shapes.jsonld");

describe("dummy", function () {
  it("data.jsonld", async function () {
    const report = await validateData({
      dataPath: path.resolve(__dirname, "data.jsonld"),
      shapesPath
    });

    assert.ok(report.conforms);
  });
});

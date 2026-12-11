import fs from "fs-extra";
import {fileURLToPath} from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

mergeJsonld();

/**
 * This method merges the 3 JSON-LD files in a single JSON-LD file called `merged.jsonld`.
 */
async function mergeJsonld() {
  const shapes = await fs.readJson(path.resolve(__dirname, "../build/shapes.jsonld"));
  const vocabulary = await fs.readJson(path.resolve(__dirname, "../build/ldt4ssc-vocabulary.jsonld"));
  const instances = await fs.readJson(path.resolve(__dirname, "../build/ldt4ssc-instances.jsonld"));

  const result = [];
  result.push(shapes[0]);
  result.push(vocabulary[0]);
  result.push(instances[0]);

  fs.writeJson(path.resolve(__dirname, "../build/merged.jsonld"), result, {
    spaces: 2
  });
}

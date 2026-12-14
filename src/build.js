import fs from "fs-extra";
import {fileURLToPath} from "url";
import path from "path";
import {rdfParser} from "rdf-parse";
import {rdfSerializer} from "rdf-serialize";
import streamifyString from "streamify-string";
import stringifyStream from "stream-to-string";
import {parse} from "yaml";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const baseIRI = "http://example.com/ldt4ssc/";

build();

/**
 * This method builds the JSON-LD, Turtle and N-Triples files, based on the YAML files.
 */
async function build() {
  await fs.ensureDir(path.resolve(__dirname, "../build/"));
  const shapesJsonldPath = path.resolve(__dirname, "../build/shapes.jsonld");
  const shapesNtriplesPath = path.resolve(__dirname, "../build/shapes.nt");
  const shapesYamlPath = path.resolve(__dirname, "../src/shapes.yaml");

  const vocabularyJsonldPath = path.resolve(__dirname, "../build/ldt4ssc-vocabulary.jsonld");
  const vocabularyNtriplesPath = path.resolve(__dirname, "../build/ldt4ssc-vocabulary.nt");
  const vocabularyYamlPath = path.resolve(__dirname, "../src/ldt4ssc-vocabulary.yaml");

  const instancesJsonldPath = path.resolve(__dirname, "../build/ldt4ssc-instances.jsonld");
  const instancesNtriplesPath = path.resolve(__dirname, "../build/ldt4ssc-instances.nt");
  const instancesYamlPath = path.resolve(__dirname, "../src/ldt4ssc-instances.yaml");

  const mergedJsonldPath = path.resolve(__dirname, "../build/merged.jsonld");
  const mergedNtriplesPath = path.resolve(__dirname, "../build/merged.nt");
  const mergedTurtlePath = path.resolve(__dirname, "../build/merged.ttl");

  const shapesJsonld = await convertYamlToJson(shapesYamlPath, shapesJsonldPath);
  const shapesNtriples = await convertJsonldToNtriples(shapesJsonld, shapesNtriplesPath);

  const vocabularyJsonld = await convertYamlToJson(vocabularyYamlPath, vocabularyJsonldPath);
  const vocabularyNtriples = await convertJsonldToNtriples(vocabularyJsonld, vocabularyNtriplesPath);

  const instancesJsonld = await convertYamlToJson(instancesYamlPath, instancesJsonldPath);
  const instancesNtriples = await convertJsonldToNtriples(instancesJsonld, instancesNtriplesPath);

  const mergedNtriples = shapesNtriples + vocabularyNtriples + instancesNtriples;

  fs.writeFile(mergedNtriplesPath, mergedNtriples);

  convertNtriplesToJsonld(mergedNtriples, mergedJsonldPath);
  convertNtriplesToTurtle(mergedNtriples, mergedTurtlePath);
}

/**
 * This function converts JSON-LD to N-Triples, writes the N-Triples to a new file, and returns the N-Triples.
 * @param {object} jsonld - The JSON-LD that needs to be converted.
 * @param {string} ntriplesPath - The path of the new N-Triples file.
 * @returns {string} The N-Triples version of the JSON-LD.
 */
async function convertJsonldToNtriples(jsonld, ntriplesPath) {
  const inputTextStream = streamifyString(JSON.stringify(jsonld));
  const quadStream = rdfParser.parse(inputTextStream, {contentType: "application/ld+json", baseIRI});
  const outputTextStream = rdfSerializer.serialize(quadStream, {contentType: "application/n-triples"});
  const output = await stringifyStream(outputTextStream);

  await fs.writeFile(ntriplesPath, output);

  return output;
}

/**
 * This function converts the content of YAML file to JSON, writes the JSON to a new file, and returns the JSON.
 * @param {string} yamlPath - The path of the YAML file.
 * @param {string} jsonPath - The path of the JSON file.
 * @returns {object} - The JSON version of the YAML content.
 */
async function convertYamlToJson(yamlPath, jsonPath) {
  const yaml = await fs.readFile(yamlPath, "utf8");
  const json = parse(yaml);
  await fs.writeJson(jsonPath, parse(yaml), {
    spaces: 2
  });

  return json;
}

/**
 * This function converts N-Triples to JSON-LD, writes the JSON-LD to a new file, and returns the JSON-LD.
 * @param {string} ntriples - The N-Triples content.
 * @param {string} jsonldPath - The path of the new JSON-LD file.
 * @returns {object} The JSON-LD version of the N-Triples.
 */
async function convertNtriplesToJsonld(ntriples, jsonldPath) {
  const inputTextStream = streamifyString(ntriples);
  const quadStream = rdfParser.parse(inputTextStream, {contentType: "application/n-triples", baseIRI});
  const outputTextStream = rdfSerializer.serialize(quadStream, {contentType: "application/ld+json"});
  const output = await stringifyStream(outputTextStream);

  await fs.writeFile(jsonldPath, output);

  return output;
}

/**
 * This function converts N-Triples to Turtle, writes the Turtle to a new file, and returns the Turtle.
 * @param {string} ntriples - The N-Triples content.
 * @param {string} turtlePath - The path of the new Turtle file.
 * @returns {string} The Turtle version of the N-Triples.
 */
async function convertNtriplesToTurtle(ntriples, turtlePath) {
  const inputTextStream = streamifyString(ntriples);
  const quadStream = rdfParser.parse(inputTextStream, {contentType: "application/n-triples", baseIRI});
  const outputTextStream = rdfSerializer.serialize(quadStream, {
    contentType: "text/turtle",
    prefixes: {
      l4s: "http://example.com/ldt4ssc/",
      xsd: "http://www.w3.org/2001/XMLSchema#",
      dct: "http://purl.org/dc/terms/",
      dcat: "https://www.w3.org/ns/dcat#",
      foaf: "http://xmlns.com/foaf/0.1/",
      rdfs: "http://www.w3.org/2000/01/rdf-schema#",
      vcard: "http://www.w3.org/2006/vcard/ns#",
      skos: "http://www.w3.org/2004/02/skos/core#",
      sh: "http://www.w3.org/ns/shacl#"
    }
  });
  const output = await stringifyStream(outputTextStream);

  await fs.writeFile(turtlePath, output);

  return output;
}

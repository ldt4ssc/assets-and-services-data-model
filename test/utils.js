import rdf from "@zazuko/env-node";
import SHACLValidator from "rdf-validate-shacl";

/**
 * This function validates given data against a given shape and returns the report.
 * @param {object} options - The options of the function.
 * @param {string} options.shapesPath - The path of the file with the shapes.
 * @param {string} options.dataPath - The path of the file with the data.
 * @returns {ValidationReport} - The report of the validation.
 */
export async function validateData({shapesPath, dataPath}) {
  const shapes = await rdf.dataset().import(rdf.fromFile(shapesPath));
  const data = await rdf.dataset().import(rdf.fromFile(dataPath));

  const validator = new SHACLValidator(shapes, { factory: rdf });
  const report = await validator.validate(data);

  // Check conformance: `true` or `false`
  // console.log(report.conforms)
  //
  // for (const result of report.results) {
  //   // See https://www.w3.org/TR/shacl/#results-validation-result for details
  //   // about each property
  //   console.log(result.message)
  //   console.log(result.path)
  //   console.log(result.focusNode)
  //   console.log(result.severity)
  //   console.log(result.sourceConstraintComponent)
  //   console.log(result.sourceShape)
  // }
  //
  // // Validation report as RDF dataset
  // console.log(await report.dataset.serialize({ format: 'text/n3' }))
  return report;
}

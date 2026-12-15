# Assets and Services Data Model

TODO: Write intro.

## Data model, vocabulary, and instances

We define the SHACL shapes in `src/shapes.yaml`.
We need additional classes and properties,
which we defined in `src/ldt4ssc-vocabulary.yaml`.
We defined the necessary instances in `src/ldt4ssc-instances.yaml`.

## Build

This converts the YAML files to JSON-LD, N-Triples, and Turtle files and
puts them in the folder `build`.
It also generates a single JSON-LD file, N-Triples file, and Turtle file
in which the shapes, additional classes and properties, and instances are merged.

1. Install dependencies via

   ```shell
   npm i
   ```

2. Execute the build script via

   ```shell
   npm run build
   ```

3. You find the new files in the folder `build`.

## Test

1. Install dependencies via

   ```shell
   npm i
   ```

2. Run tests via

   ```shell
   npm test
   ```

## Deployment

We automatically deploy the JSON-LD, N-Triples, and Turtle files via GitHub Pages.
You find them at <https://knowledgehub.ldt4ssc.eu/assets-and-services-data-model/>.

## Linters

You use the following commands to lint the code and documentation:

- Lint JavaScript via

  ```shell
  npm run lint:js
  ```

- Lint JavaScript and automatically apply fixes via

  ```shell
  npm run lint:js:fix
  ```

- Lint Markdown via

  ```shell
  npm run lint:markdown
  ```

- Lint Markdown and automatically apply fixes via

  ```shell
  npm run lint:markdown:fix
  ```

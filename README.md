# Assets and Services Data Model

TODO: Write intro.

## Data model

We define the SHACL shapes in `src/shapes.yaml`.

1. Install dependencies via

   ```shell
   npm i
   ```

2. Generate JSON-LD via

   ```shell
   npm run generate-jsonld
   ```

You find the data model as a SHACL in `build/shapes.jsonld`.

## Test

1. Install dependencies via

   ```shell
   npm i
   ```

2. Run tests via

   ```shell
   npm test
   ```

## Linters

You use the following commands to the lint the code and documentation:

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

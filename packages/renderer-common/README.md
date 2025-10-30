# renderer-common

This package exposes core types.

## Types

The package provided the developer with the default renderer type `Renderer` with two main functions:

- `.render(element, offsetX?, offsetY)`
  Render a matrix to the canvas
- `.clear()`
  Clears the entire canvas

Example:

```ts
import { WebRenderer } from "renderer-web";

const renderer = new WebRenderer(canvas, 800, 600);

renderer.render(
  {
    matrix: [
      [1, 1, 1],
      [1, 0, 1],
      [1, 1, 1],
    ],
  },
  5,
  5
);
```

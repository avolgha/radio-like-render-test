# renderer-web

This package provided a renderer implementation for drawing into a web canvas.

## API

The packages exports a class called `WebRenderer` which is the primary tool to draw onto the canvas. It has to be constructed with a canvas element, and optionally the width and height the canvas should be. **Important**: The renderer will not adapt to current settings so you have to pass them in the constructor.

This renderer exposes three functions:

- `.render(element, offsetX?, offsetY?)`
  Render a matrix to the canvas
- `.renderBackground()`
  Render a pixelated background. This is just for you to rerender the background after a clear. If you dont want one right away, you have to clear the canvas after creating the WebRenderer.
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

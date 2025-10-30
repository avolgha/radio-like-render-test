# renderer-util

This package provided currently an extension to any default renderer, allowing text to be rendered easily with a Pixel-type font.

## API

The packages exports a function called `extendRenderer(renderer)` which takes in your current renderer and returns the extension.

This extended renderer exposes two functions:

- `.stringToMatrix(template, fullMatrix?, matrixOffset?)`
  Convert a string to a displayable matrix. Option to extend the matrix to stretch out to the whole screen through the `fullMatrix` parameter (default: `false`). If you have a side-padding on your display, you can shrink the stretch evenly on both sides through the `matrixOffset` parameter (default: `0`).
- `.renderString(template, offsetX?, offsetY?)`
  Render a given string to the display with a padding in x and y direction.

Example:

```ts
import { extendRenderer } from "renderer-util";
import { WebRenderer } from "renderer-web";

const renderer = extendRenderer(new WebRenderer(canvas, 800, 600));

const text = "Hello World.";

renderer.renderString(text, 5, 5);

// or

const matrix = renderer.stringToMatrix(text);
renderer.render({ matrix }, 5, 5);
```

## Types

You can find the type defintion of the `ExtendedRenderer<T>` in the same default export. The type requires an extra parameter which has to be an instance of the default project `Renderer`.

```ts
import type { ExtendedRenderer } from "renderer-util";
import { extendRenderer } from "renderer-util";
import { WebRenderer } from "renderer-web";

const renderer: ExtendedRenderer<WebRenderer> = extendRenderer(new WebRenderer(...));
```

## Font

The Font is a collection of matricies who are defined currently for a few Symbols (Alphabet, Numbers, etc). These can be found in the source file at `src/chars.ts`.

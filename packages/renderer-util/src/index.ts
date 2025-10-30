import type { Renderer } from "renderer-common";
import chars from "./chars.js";

export type ExtendedRenderer<T extends Renderer> = T & {
    stringToMatrix(
        template: string,
        fullMatrix?: boolean,
        matrixOffset?: number
    ): number[][];
    renderString(template: string, offsetX?: number, offsetY?: number): void;
};

export function extendRenderer<T extends Renderer>(
    renderer: T
): ExtendedRenderer<T> {
    Object.getPrototypeOf(renderer).stringToMatrix = function (
        this: ExtendedRenderer<T>,
        template: string,
        fullMatrix = false,
        matrixOffset = 0
    ) {
        const matrix: number[][] = [];

        template
            .split("")
            .map((char) => char.toUpperCase())
            .map((char) => {
                if (char in chars) {
                    return chars[char as keyof typeof chars];
                }

                return chars[" "];
            })
            .forEach((m) => {
                for (let y = 0; y < m.length; y++) {
                    const base = matrix[y] || [];
                    matrix[y] = base.concat(m[y]!).concat([0]);
                }
            });

        if (fullMatrix === false) {
            return matrix;
        }

        // NOTE: possible optimization: calculate needed one time because it is constant
        //       for all of our generated string matricies
        return matrix.map((row) => {
            const needed = this._width() - row.length - 2 * matrixOffset - 1;
            if (needed > 0) return row.concat(new Array(needed).fill(0));
            else return row;
        });
    };

    Object.getPrototypeOf(renderer).renderString = function (
        this: ExtendedRenderer<T>,
        template: string,
        offsetX?: number,
        offsetY?: number
    ) {
        this.render(
            { matrix: this.stringToMatrix(template) },
            offsetX,
            offsetY
        );
    };

    return renderer as ExtendedRenderer<T>;
}

import type { RenderElement, Renderer } from "renderer-common";

const createMatrix = ({
    w = 100,
    h = 30,
    x = 0,
}: {
    w?: number;
    h?: number;
    x?: number;
} = {}) => Array.from({ length: h }, (_) => new Array(w).fill(x));

export class WebRenderer implements Renderer {
    private static readonly GAP = 10;
    private static readonly PX_WIDTH = 5;
    private static readonly PX_HEIGHT = 5;

    private readonly context: CanvasRenderingContext2D;
    private matrix: number[][];

    private readonly maxMatrixWidth: number;
    private readonly maxMatrixHeight: number;

    private style = {
        // defaultColor: "red",
        defaultColor: "white",
        // defaultBackground: "#cccccccc",
        defaultBackground: "#cccccc11",
        // clearColor: "white",
        clearColor: "#181a1b",
    } as const;

    constructor(canvas: HTMLCanvasElement, width = 380, height = 90) {
        if (!canvas) {
            throw new Error(
                "Canvas element is required to initialize WebRenderer."
            );
        }

        const context = canvas.getContext("2d");
        if (!context) {
            throw new Error("Failed to get 2D context from the canvas.");
        }

        this.context = context;
        context.translate(0.5, 0.5);
        canvas.width = width;
        canvas.height = height;

        this.maxMatrixWidth = Math.floor(
            (width + WebRenderer.GAP) / WebRenderer.GAP
        );
        this.maxMatrixHeight = Math.floor(
            (height + WebRenderer.GAP) / WebRenderer.GAP
        );

        this.matrix = createMatrix({
            w: this.maxMatrixWidth,
            h: this.maxMatrixHeight,
        });
        this.renderBackground();
    }

    render(element: RenderElement, offsetX = 0, offsetY = 0): void {
        this._render_char(element, offsetX, offsetY);
        this._render_matrix(this.style.defaultColor);
    }

    private _render_char(
        element: RenderElement,
        offsetX: number,
        offsetY: number
    ): void {
        for (let y = 0; y < element.matrix.length; y++) {
            const row = element.matrix[y]!;
            for (let x = 0; x < row.length; x++) {
                if (y + offsetY > this.maxMatrixHeight) continue;
                if (x + offsetX > this.maxMatrixWidth) continue;

                this.matrix[y + offsetY]![x + offsetX] = row[x]!;
            }
        }
    }

    private _render_matrix(color: string): void {
        this.context.fillStyle = color;
        for (let y = 0; y < this.matrix.length; y++)
            for (let x = 0; x < this.matrix[y]!.length; x++)
                if (this.matrix[y]![x] === 1)
                    this.context.fillRect(
                        WebRenderer.PX_WIDTH / 2 + x * WebRenderer.GAP,
                        WebRenderer.PX_HEIGHT / 2 + y * WebRenderer.GAP,
                        WebRenderer.PX_WIDTH,
                        WebRenderer.PX_HEIGHT
                    );
    }

    renderBackground(): void {
        const currentMatrix = this.matrix;
        this.matrix = createMatrix({
            w: this.maxMatrixWidth,
            h: this.maxMatrixHeight,
            x: 1,
        });
        this._render_matrix(this.style.defaultBackground);
        this.matrix = currentMatrix;
    }

    clear(): void {
        this.context.fillStyle = this.style.clearColor;
        this.context.fillRect(
            0,
            0,
            this.context.canvas.width,
            this.context.canvas.height
        );
    }

    _width(): number {
        return this.maxMatrixWidth;
    }
}

export type RenderElement = {
    matrix: number[][];
};

export interface Renderer {
    render(element: RenderElement, offsetX?: number, offsetY?: number): void;
    clear(): void;
    _width(): number;
}

import { WebRenderer } from "renderer-web";
import { extendRenderer } from "renderer-util";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <canvas id="canvas" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);"></canvas>
`;

const canvas = document.getElementById("canvas")! as HTMLCanvasElement;
const renderer = extendRenderer(new WebRenderer(canvas));

function movingText(text: string, duration = 250, offset = 2) {
    const baseMatrix = renderer.stringToMatrix(text + " ", true, offset);
    renderer.render({ matrix: baseMatrix }, offset, offset);

    setInterval(function () {
        renderer.clear();
        renderer.renderBackground();
        renderer.render({ matrix: baseMatrix }, offset, offset);

        baseMatrix.forEach((line) => {
            line.push(line.shift()!);
        });
    }, duration);
}

movingText("Hallo!");

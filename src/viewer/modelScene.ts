import { AmbientLight } from "three";
import { BufferGeometry } from "three";
import { DirectionalLight } from "three";
import { EdgesGeometry } from "three";
import { LineBasicMaterial } from "three";
import { LineSegments } from "three";
import { Mesh } from "three";
import { MeshStandardMaterial } from "three";
import { Scene } from "three";
import { WebGLRenderer } from "three";
import { orbitCamera } from "./orbitCamera";
import { VIEWER } from "./viewerConfig";

/** A live 3D view of one model at a time, drawn into a canvas. */
export interface ModelScene {
  /** Shows a model whose bounding sphere is computed, replacing and freeing the one before. */
  readonly show: (model: BufferGeometry) => void;
  /** Takes away the model shown, leaving the view empty. */
  readonly clear: () => void;
  /** Goes back to the starting view of the model shown. */
  readonly resetView: () => void;
  /** Frees the renderer and everything it drew. */
  readonly dispose: () => void;
}

function watchTheme(changed: () => void): () => void {
  const observer = new MutationObserver(changed);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return (): void => {
    observer.disconnect();
  };
}

/**
 * Makes the 3D view in a canvas, or gives undefined when the browser has no WebGL. The model takes
 * the canvas's CSS `fill` and its edges the `stroke`, read again when the page's theme changes.
 */
export function createModelScene(canvas: HTMLCanvasElement): ModelScene | undefined {
  const context = canvas.getContext("webgl2", { antialias: true, alpha: true });
  if (context === null) {
    return undefined;
  }
  const renderer = new WebGLRenderer({ canvas, context });
  const surface = new MeshStandardMaterial({
    roughness: VIEWER.roughness,
    polygonOffset: true,
    polygonOffsetFactor: VIEWER.edgeOffset,
    polygonOffsetUnits: VIEWER.edgeOffset,
  });
  const ink = new LineBasicMaterial();
  const mesh = new Mesh(new BufferGeometry(), surface);
  const edges = new LineSegments(new BufferGeometry(), ink);
  const light = new DirectionalLight(VIEWER.lightColor, VIEWER.keyLight);
  const scene = new Scene();
  scene.add(new AmbientLight(VIEWER.lightColor, VIEWER.fillLight), light, light.target);
  const orbit = orbitCamera(canvas, render);

  function render(): void {
    orbit.aim(light);
    renderer.render(scene, orbit.camera);
  }
  const color = (): void => {
    const { fill, stroke } = getComputedStyle(canvas);
    surface.color.setStyle(fill);
    ink.color.setStyle(stroke);
    render();
  };
  const fit = (): void => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (width === 0 || height === 0) return;
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height, false);
    orbit.resize(width / height);
    render();
  };
  const freeModel = (): void => {
    mesh.geometry.dispose();
    edges.geometry.dispose();
  };

  const sizes = new ResizeObserver(fit);
  sizes.observe(canvas);
  const unwatchTheme = watchTheme(color);
  canvas.addEventListener("webglcontextrestored", render);
  color();

  return {
    show: (model): void => {
      freeModel();
      mesh.geometry = model;
      edges.geometry = new EdgesGeometry(model, VIEWER.edgeAngle);
      scene.add(mesh, edges);
      if (model.boundingSphere !== null) {
        orbit.frame(model.boundingSphere);
      }
      render();
    },
    clear: (): void => {
      scene.remove(mesh, edges);
      render();
    },
    resetView: (): void => {
      orbit.reset();
    },
    dispose: (): void => {
      canvas.removeEventListener("webglcontextrestored", render);
      unwatchTheme();
      sizes.disconnect();
      orbit.dispose();
      freeModel();
      surface.dispose();
      ink.dispose();
      renderer.dispose();
    },
  };
}

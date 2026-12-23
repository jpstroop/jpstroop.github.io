import type { DirectionalLight } from "three";
import { MathUtils } from "three";
import { PerspectiveCamera } from "three";
import { Sphere } from "three";
import { Vector3 } from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { VIEWER } from "./viewerConfig";

/** The viewer's camera, turned, moved and zoomed by mouse and touch around a model. */
export interface OrbitCamera {
  readonly camera: PerspectiveCamera;
  /** Fits the camera to a canvas of the given width over height. */
  readonly resize: (aspect: number) => void;
  /**
   * Frames a model by its bounding sphere: from the starting view the first time, and after that
   * from the side the camera is on, moved in or out for the new model's size.
   */
  readonly frame: (around: Readonly<Sphere>) => void;
  /** Goes back to the starting view of the model framed. */
  readonly reset: () => void;
  /** Puts a light above the camera, aimed where it looks. */
  readonly aim: (light: DirectionalLight) => void;
  /** Frees the pointer controls. */
  readonly dispose: () => void;
}

const EYE: Readonly<Vector3> = new Vector3(...VIEWER.eye).normalize();
const HALF_HEIGHT = Math.tan(MathUtils.degToRad(VIEWER.fieldOfView / 2));

function homeDistance(radius: number, aspect: number): number {
  return (radius * VIEWER.margin) / Math.sin(Math.atan(HALF_HEIGHT * Math.min(1, aspect)));
}

/** A camera for a canvas, which calls `render` whenever the pointer moves it. */
export function orbitCamera(canvas: HTMLCanvasElement, render: () => void): OrbitCamera {
  const camera = new PerspectiveCamera(VIEWER.fieldOfView);
  camera.up.set(0, 0, 1);
  const controls = new OrbitControls(camera, canvas);
  controls.addEventListener("change", render);
  const framed = new Sphere();
  const offset = new Vector3();
  let home = 0;

  const settle = (): number => {
    const before = home;
    home = homeDistance(framed.radius, camera.aspect);
    controls.minDistance = home * VIEWER.zoom.nearest;
    controls.maxDistance = home * VIEWER.zoom.farthest;
    camera.near = home / VIEWER.clipRatio;
    camera.far = home * VIEWER.clipRatio;
    camera.updateProjectionMatrix();
    return home / before;
  };
  const look = (target: Readonly<Vector3>): void => {
    controls.target.copy(target);
    camera.position.copy(target).add(offset);
    controls.update();
  };
  const rescale = (target: Readonly<Vector3>): void => {
    offset.copy(camera.position).sub(controls.target).multiplyScalar(settle());
    look(target);
  };
  const reset = (): void => {
    offset.copy(EYE).multiplyScalar(home);
    look(framed.center);
  };

  return {
    camera,
    resize: (aspect): void => {
      camera.aspect = aspect;
      if (home === 0) {
        camera.updateProjectionMatrix();
      } else {
        rescale(controls.target);
      }
    },
    frame: (around): void => {
      framed.copy(around);
      if (home === 0) {
        settle();
        reset();
      } else {
        rescale(framed.center);
      }
    },
    reset,
    aim: (light): void => {
      light.position.copy(camera.position);
      light.position.z += framed.radius;
      light.target.position.copy(controls.target);
    },
    dispose: (): void => {
      controls.removeEventListener("change", render);
      controls.dispose();
    },
  };
}

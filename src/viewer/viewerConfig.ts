/** The 3D viewer's sizes, lights and limits. */
export const VIEWER = {
  /** The camera's vertical field of view, in degrees. */
  fieldOfView: 35,
  /** The direction the camera looks from at the start, before it is normalized; Z is up. */
  eye: [-0.75, -1, 0.6],
  /** How far back the camera starts, over the distance at which the model just fits. */
  margin: 1.12,
  /** How near and how far the camera can zoom, over the distance it starts from. */
  zoom: { nearest: 0.15, farthest: 4 },
  /** The camera's near and far planes: the distance it starts from over and times this. */
  clipRatio: 100,
  /** The color of the lights. */
  lightColor: 0xffffff,
  /** The strength of the light that follows the camera. */
  keyLight: 2.4,
  /** The strength of the light that fills every side. */
  fillLight: 1.1,
  /** The model's roughness, from 0 for a mirror to 1 for none. */
  roughness: 0.85,
  /** The least angle between two faces, in degrees, that draws the edge they share. */
  edgeAngle: 25,
  /** How far the model's faces are pushed back in depth, so its edges draw over them. */
  edgeOffset: 1,
} as const;

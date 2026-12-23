import type { ModelScene } from "./modelScene";

/** A model the viewer can show. */
export interface ViewedModel {
  /** What the page calls it. */
  readonly name: string;
  /** The address of its STL file. */
  readonly stl: string;
}

/** What the viewer shows: the model chosen, how far it has come, and the scene that draws it. */
export interface ViewerState {
  readonly chosen: ViewedModel;
  /** Whether the chosen model is on its way, shown or couldn't be, or the browser has no WebGL. */
  readonly view: "loading" | "shown" | "failed" | "unsupported";
  /** The live scene, while the canvas is on the page and the browser has WebGL. */
  readonly scene: ModelScene | undefined;
}

/**
 * A change to the viewer: a scene made for the canvas or let go, no WebGL to make one, another
 * model chosen, or the chosen model shown or not loaded.
 */
export type ViewerAction =
  | { readonly type: "attached"; readonly scene: ModelScene }
  | { readonly type: "detached" }
  | { readonly type: "unsupported" }
  | { readonly type: "choose"; readonly model: ViewedModel }
  | { readonly type: "shown" }
  | { readonly type: "failed" };

/** A viewer before its canvas is on the page, with a model chosen. */
export function viewerStart(chosen: ViewedModel): ViewerState {
  return { chosen, view: "loading", scene: undefined };
}

/** The viewer's state after an action. Choosing the model already chosen changes nothing. */
export function viewerReducer(state: ViewerState, action: ViewerAction): ViewerState {
  switch (action.type) {
    case "attached":
      return { ...state, scene: action.scene };
    case "detached":
      return { ...state, scene: undefined };
    case "choose":
      return action.model === state.chosen
        ? state
        : { ...state, chosen: action.model, view: "loading" };
    case "unsupported":
    case "shown":
    case "failed":
      return { ...state, view: action.type };
  }
}

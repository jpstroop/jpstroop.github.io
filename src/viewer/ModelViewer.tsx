import "./ModelViewer.css";
import type { JSX } from "react";
import { useCallback } from "react";
import { useEffect } from "react";
import { useReducer } from "react";
import { createModelScene } from "./modelScene";
import { loadStlModel } from "./stlModel";
import { ModelFileError } from "./stlModel";
import type { ViewedModel } from "./viewerState";
import type { ViewerAction } from "./viewerState";
import { viewerReducer } from "./viewerState";
import { viewerStart } from "./viewerState";

function ModelChoice({
  models,
  chosen,
  dispatch,
}: {
  readonly models: ReadonlyArray<ViewedModel>;
  readonly chosen: ViewedModel;
  readonly dispatch: (action: ViewerAction) => void;
}): JSX.Element {
  return (
    <div className="dtaw-segmented" role="group" aria-label="Model to show">
      {models.map((model) => (
        <button
          key={model.stl}
          type="button"
          className="dtaw-segment"
          aria-pressed={model === chosen}
          onClick={() => {
            dispatch({ type: "choose", model });
          }}
        >
          {model.name}
        </button>
      ))}
    </div>
  );
}

/**
 * STL models in 3D, one at a time, with buttons to choose among them when there are several. Drag
 * or use one finger to turn the model, scroll or pinch to zoom, and right-drag or use two fingers
 * to move it; Reset view goes back to the starting view. Without WebGL, or when a file doesn't
 * load, it says the 3D view isn't available.
 */
export function ModelViewer({
  models,
}: {
  readonly models: readonly [ViewedModel, ...ReadonlyArray<ViewedModel>];
}): JSX.Element {
  const [state, dispatch] = useReducer(viewerReducer, models[0], viewerStart);
  const { chosen, view, scene } = state;

  const attach = useCallback((canvas: HTMLCanvasElement | null): (() => void) | undefined => {
    if (canvas === null) return undefined;
    const made = createModelScene(canvas);
    if (made === undefined) {
      dispatch({ type: "unsupported" });
      return undefined;
    }
    dispatch({ type: "attached", scene: made });
    return (): void => {
      made.dispose();
      dispatch({ type: "detached" });
    };
  }, []);

  useEffect(() => {
    if (scene === undefined) return undefined;
    const request = new AbortController();
    const show = async (): Promise<void> => {
      try {
        const model = await loadStlModel(chosen.stl, request.signal);
        if (request.signal.aborted) return;
        scene.show(model);
        dispatch({ type: "shown" });
      } catch (error: unknown) {
        if (request.signal.aborted) return;
        scene.clear();
        dispatch({ type: "failed" });
        if (!(error instanceof ModelFileError)) throw error;
      }
    };
    void show();
    return (): void => {
      request.abort();
    };
  }, [scene, chosen]);

  if (view === "unsupported") {
    return (
      <p className="model-viewer" role="status">
        The 3D view isn’t available, because this browser doesn’t offer WebGL. The downloads still
        work.
      </p>
    );
  }
  return (
    <section className="model-viewer" aria-label="3D view">
      {models.length > 1 && <ModelChoice models={models} chosen={chosen} dispatch={dispatch} />}
      <div className="model-stage">
        <canvas ref={attach} role="img" aria-label={`${chosen.name} in 3D`} />
        <p role="status">
          {view === "loading" && "Loading the 3D view…"}
          {view === "failed" &&
            "The 3D view isn’t available, because this file didn’t load. The downloads are below."}
        </p>
      </div>
      <div className="model-tools">
        <p className="dtaw-note">
          Drag to turn it, scroll or pinch to zoom, and right-drag or use two fingers to move it.
        </p>
        <button
          type="button"
          className="dtaw-button"
          disabled={view !== "shown"}
          onClick={() => {
            scene?.resetView();
          }}
        >
          Reset view
        </button>
      </div>
    </section>
  );
}

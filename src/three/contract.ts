/** Contrato sem import de Three para manter a página estática fora do bundle 3D. */
export type SceneStage = "hero" | "foam" | "finish" | "tire";

export interface ParaisoSceneApi {
  init(canvas: HTMLCanvasElement): void;
  setStage(stage: SceneStage, progress: number): void;
  pause(): void;
  resume(): void;
  resize(): void;
  dispose(): void;
}

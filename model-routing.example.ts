export type VibeSpeakAction =
  | "NAVIGATE"
  | "CREATE_SCREEN"
  | "UPDATE_SCREEN"
  | "UPDATE_STYLE"
  | "DUPLICATE_SCREEN";

export type VibeSpeakLayer = "stage_manager" | "architect" | "hydrator";

export interface ModelPolicy {
  stage_manager: string;
  architect: string;
  hydrator: string;
  fallback: string;
}

export const defaultModelPolicy: ModelPolicy = {
  stage_manager: process.env.VIBESPEAK_MODEL_STAGE_MANAGER ?? "gpt-oss-120b",
  architect: process.env.VIBESPEAK_MODEL_ARCHITECT ?? "gpt-oss-120b",
  hydrator: process.env.VIBESPEAK_MODEL_HYDRATOR ?? "zai-glm-4.7",
  fallback: process.env.VIBESPEAK_MODEL_FALLBACK ?? "llama-3.3-70b",
};

export function modelForLayer(layer: VibeSpeakLayer, policy: ModelPolicy = defaultModelPolicy): string {
  return policy[layer] || policy.fallback;
}

export function modelForAction(action: VibeSpeakAction, policy: ModelPolicy = defaultModelPolicy): string {
  if (action === "CREATE_SCREEN" || action === "UPDATE_SCREEN" || action === "DUPLICATE_SCREEN") {
    return modelForLayer("hydrator", policy);
  }
  return modelForLayer("stage_manager", policy);
}

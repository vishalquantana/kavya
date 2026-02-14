# VibeSpeak: App Manifest Specification

The manifest is the source of truth for all generated screens, routing, styling, and action history during a live demo.

## 1. Canonical JSON Shape

```json
{
  "project_name": "DemoApp",
  "active_screen": "dashboard_01",
  "model_policy": {
    "stage_manager": "gpt-oss-120b",
    "architect": "gpt-oss-120b",
    "hydrator": "zai-glm-4.7",
    "fallback": "llama-3.3-70b"
  },
  "global_theme": {
    "mode": "dark",
    "primary_color": "#8B5CF6",
    "style_preset": "neo-brutalist"
  },
  "screens": [
    {
      "id": "dashboard_01",
      "name": "Main Dashboard",
      "route": "/",
      "blueprint": "ASCII_STRING_HERE",
      "file_path": "/src/pages/Dashboard.tsx",
      "components": ["Sidebar", "Header", "AnalyticsGrid"],
      "updated_at": "2026-02-15T01:40:00Z"
    },
    {
      "id": "settings_02",
      "name": "User Settings",
      "route": "/settings",
      "blueprint": "ASCII_STRING_HERE",
      "file_path": "/src/pages/Settings.tsx",
      "components": ["ProfileForm", "NotificationToggle"],
      "updated_at": "2026-02-15T01:42:00Z"
    }
  ],
  "history": [
    {
      "timestamp": "2026-02-15T01:40:00Z",
      "command": "Add a dark mode dashboard",
      "action": "CREATE_SCREEN",
      "target_screen_id": "dashboard_01"
    }
  ]
}
```

## 2. Field Semantics

- `project_name`: Display/project label.
- `active_screen`: Current screen id receiving updates unless navigation overrides it.
- `model_policy`: Runtime model mapping for each layer.
- `global_theme`: Shared style baseline across all pages.
- `screens[]`: Registry of generated pages and code location.
- `history[]`: Append-only event log for demo traceability and replay.

## 3. Validation Rules

- `screens[].id` must be unique.
- `screens[].route` must be unique.
- `active_screen` must reference an existing `screens[].id`.
- `model_policy.stage_manager` and `model_policy.architect` should default to `gpt-oss-120b`.
- `model_policy.hydrator` should default to `zai-glm-4.7`.
- `screens[].file_path` must map to a real project file after hydration.
- `history[].timestamp` must be ISO-8601 UTC string.

## 4. Action Update Rules

### NAVIGATE
- Set `active_screen` to target.
- Do not mutate blueprint/code fields.
- Append history event.

### CREATE_SCREEN
- Add new `screens[]` item with new `id`, `route`, `file_path`.
- Set `active_screen` to new screen.
- Append history event.

### UPDATE_SCREEN
- Update `screens[active].blueprint`, `components`, and `updated_at`.
- Keep `id`, `route`, and `file_path` stable unless explicitly requested.
- Append history event.

### UPDATE_STYLE
- Update `global_theme`.
- Optionally append screen-level style components if generated.
- Append history event.

### DUPLICATE_SCREEN
- Copy source screen to new id/name/route/file.
- Set `active_screen` to copied screen.
- Append history event.

## 5. Usage in Runtime

1. Orchestrator reads `manifest` + `voice_input` to choose action.
2. Architect receives current blueprint context from `active_screen`.
3. Hydrator receives `file_path` target from `active_screen`.
4. Router navigates using `screens[].route`.
5. Manifest persists after each successful hydration cycle.

## 6. Persistence Guidance

- Store manifest in frontend state for instant access.
- Mirror to local storage/session storage for refresh recovery.
- Optionally sync to backend for multi-device continuity.

## 7. Minimal TypeScript Type (Optional)

```ts
export type ManifestAction =
  | "NAVIGATE"
  | "CREATE_SCREEN"
  | "UPDATE_SCREEN"
  | "UPDATE_STYLE"
  | "DUPLICATE_SCREEN";

export interface AppManifest {
  project_name: string;
  active_screen: string;
  model_policy: {
    stage_manager: string;
    architect: string;
    hydrator: string;
    fallback: string;
  };
  global_theme: {
    mode: "light" | "dark";
    primary_color: string;
    style_preset: string;
  };
  screens: Array<{
    id: string;
    name: string;
    route: string;
    blueprint: string;
    file_path: string;
    components: string[];
    updated_at: string;
  }>;
  history: Array<{
    timestamp: string;
    command: string;
    action: ManifestAction;
    target_screen_id?: string;
  }>;
}
```

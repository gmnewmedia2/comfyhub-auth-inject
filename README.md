# comfyhub-auth-inject

Tiny ComfyUI custom_node (frontend extension only) that wraps the browser's
`fetch` so every `POST /api/prompt` request automatically includes the user's
Comfy.org API key inside `extra_data`.

## Why

ComfyUI's frontend stores the Comfy.org API key in settings
(`Comfy.api.api_key_comfy_org`) but does not include it in the prompt body
that gets POSTed to `/api/prompt`. API-credit nodes (Gemini / Nano Banana /
ElevenLabs / Kling / ...) therefore see no auth header on the upstream call and
return `401 No Authorization header found`.

This extension transparently lifts the key from settings into every prompt body
without requiring the user to click "Login" in the UI.

## How

Installs a single `fetch` wrapper that, on `/prompt` POSTs, parses the JSON
body, sets `extra_data.api_key_comfy_org` (and `auth_token_comfy_org` if
present) from ComfyUI settings, and re-serializes. No backend code is touched.

Idempotent — guarded by `window.__comfyhubAuthInjectInstalled`.

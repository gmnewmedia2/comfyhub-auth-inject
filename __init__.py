"""comfyhub-auth-inject

Frontend-only extension. Wraps window.fetch so /api/prompt requests automatically
carry the user's Comfy.org API key (and auth token) in `extra_data`, sourced from
ComfyUI settings. This bridges the gap where ComfyUI's frontend stores the key
in settings (Comfy.api.api_key_comfy_org) but does not include it in the prompt
body — leaving API-credit nodes (e.g. Gemini / Nano Banana) returning 401.

No Python node registrations; this package just exposes a static `web/` folder.
"""

WEB_DIRECTORY = "./web"

NODE_CLASS_MAPPINGS = {}
NODE_DISPLAY_NAME_MAPPINGS = {}

__all__ = ["NODE_CLASS_MAPPINGS", "NODE_DISPLAY_NAME_MAPPINGS", "WEB_DIRECTORY"]

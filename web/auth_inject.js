import { app } from "../../scripts/app.js";

const SETTING_API_KEY = "Comfy.api.api_key_comfy_org";
const SETTING_AUTH_TOKEN = "Comfy.api.auth_token_comfy_org";

function readKey(name) {
    try {
        const v = app.ui?.settings?.getSettingValue?.(name);
        return typeof v === "string" && v.trim() ? v.trim() : null;
    } catch {
        return null;
    }
}

function injectIntoBody(rawBody) {
    let body;
    try {
        body = typeof rawBody === "string" ? JSON.parse(rawBody) : rawBody;
    } catch {
        return rawBody;
    }
    if (!body || typeof body !== "object") return rawBody;

    body.extra_data = body.extra_data || {};
    if (!body.extra_data.api_key_comfy_org) {
        const k = readKey(SETTING_API_KEY);
        if (k) body.extra_data.api_key_comfy_org = k;
    }
    if (!body.extra_data.auth_token_comfy_org) {
        const t = readKey(SETTING_AUTH_TOKEN);
        if (t) body.extra_data.auth_token_comfy_org = t;
    }
    return JSON.stringify(body);
}

function shouldPatch(url, opts) {
    if (!opts || opts.method !== "POST" || !opts.body) return false;
    const u = typeof url === "string" ? url : url?.url || "";
    return u.endsWith("/prompt") || u.endsWith("/api/prompt");
}

(function patchFetchOnce() {
    if (window.__comfyhubAuthInjectInstalled) return;
    window.__comfyhubAuthInjectInstalled = true;
    const orig = window.fetch.bind(window);
    window.fetch = function (input, init) {
        try {
            if (shouldPatch(input, init)) {
                init = { ...init, body: injectIntoBody(init.body) };
            }
        } catch (e) {
            console.warn("[comfyhub-auth-inject] body patch failed", e);
        }
        return orig(input, init);
    };
    console.log("[comfyhub-auth-inject] fetch wrapper installed");
})();

app.registerExtension({
    name: "comfyhub.authInject",
});

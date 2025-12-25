var XD9 = O(() => {
    K5();
    e2();
    c1();
    NZA();
    Ki();
    aW7 = new Set(["tengu_api_error", "tengu_api_success", "tengu_compact_failed", "tengu_model_fallback_triggered", "tengu_oauth_error", "tengu_oauth_success", "tengu_oauth_token_refresh_failure", "tengu_oauth_token_refresh_success", "tengu_oauth_token_refresh_lock_acquiring", "tengu_oauth_token_refresh_lock_acquired", "tengu_oauth_token_refresh_starting", "tengu_oauth_token_refresh_completed", "tengu_oauth_token_refresh_lock_releasing", "tengu_oauth_token_refresh_lock_released", "tengu_query_error", "tengu_tool_use_error", "tengu_tool_use_success"]), oW7 = ["arch", "clientType", "errorType", "http_status_range", "http_status", "model", "platform", "provider", "toolName", "userType", "version", "versionBase"];
    kfA = [];
    sW7 = W0(async () => {
        if (YW()) return sD1 = !1, !1;
        try {
            let A = async () => {
                if (Yp) clearTimeout(Yp), Yp = null;
                await zR0()
            };
            return process.on("beforeExit", A), sD1 = !0, !0
        } catch (A) {
            return t(A instanceof Error ? A : Error(String(A))), sD1 = !1, !1
        }
    })
});


function xZA(A) {
    if (!Ch(A.scopes)) return n("tengu_oauth_tokens_not_claude_ai", {}), {
        success: !0
    };
    if (!A.refreshToken || !A.expiresAt) return n("tengu_oauth_tokens_inference_only", {}), {
        success: !0
    };
    let Q = tq(),
        B = Q.name;
    try {
        let G = Q.read() || {};
        G.claudeAiOauth = {
            accessToken: A.accessToken,
            refreshToken: A.refreshToken,
            expiresAt: A.expiresAt,
            scopes: A.scopes,
            subscriptionType: A.subscriptionType,
            rateLimitTier: A.rateLimitTier
        };
        let Z = Q.update(G);
        if (Z.success) n("tengu_oauth_tokens_saved", {
            storageBackend: B
        });
        else n("tengu_oauth_tokens_save_failed", {
            storageBackend: B
        });
        return d6.cache?.clear?.(), PrA(), Z
    } catch (G) {
        return t(G), n("tengu_oauth_tokens_save_exception", {
            storageBackend: B,
            error: G.message
        }), {
            success: !1,
            warning: "Failed to save OAuth tokens"
        }
    }
}

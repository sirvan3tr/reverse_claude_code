async function Vg(A = 0) {
    let B = d6();
    if (!B?.refreshToken || !ec(B.expiresAt)) return !1;
    if (!Ch(B.scopes)) return !1;
    if (d6.cache?.clear?.(), B = d6(), !B?.refreshToken || !ec(B.expiresAt)) return !1;
    let G = vQ();
    jA().mkdirSync(G);
    let Y;
    try {
        n("tengu_oauth_token_refresh_lock_acquiring", {}), Y = await NsQ.lock(G), n("tengu_oauth_token_refresh_lock_acquired", {})
    } catch (J) {
        if (J.code === "ELOCKED") {
            if (A < 5) return n("tengu_oauth_token_refresh_lock_retry", {
                retryCount: A + 1
            }), await new Promise((X) => setTimeout(X, 1000 + Math.random() * 1000)), Vg(A + 1);
            return n("tengu_oauth_token_refresh_lock_retry_limit_reached", {
                maxRetries: 5
            }), !1
        }
        return t(J), n("tengu_oauth_token_refresh_lock_error", {
            error: J.message
        }), !1
    }
    try {
        if (d6.cache?.clear?.(), B = d6(), !B?.refreshToken || !ec(B.expiresAt)) return n("tengu_oauth_token_refresh_race_resolved", {}), !1;
        n("tengu_oauth_token_refresh_starting", {});
        let J = await bO1(B.refreshToken);
        return xZA(J), d6.cache?.clear?.(), !0
    } catch (J) {
        return t(J instanceof Error ? J : Error(String(J))), !1
    } finally {
        n("tengu_oauth_token_refresh_lock_releasing", {}), await Y(), n("tengu_oauth_token_refresh_lock_released", {})
    }
}


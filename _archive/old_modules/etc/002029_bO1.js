async function bO1(A) {
    let Q = {
        grant_type: "refresh_token",
        refresh_token: A,
        client_id: D9().CLIENT_ID,
        scope: Aq1.join(" ")
    };
    try {
        let B = await SQ.post(D9().TOKEN_URL, Q, {
            headers: {
                "Content-Type": "application/json"
            }
        });
        if (B.status !== 200) throw Error(`Token refresh failed: ${B.statusText}`);
        let G = B.data,
            {
                access_token: Z,
                refresh_token: Y = A,
                expires_in: J
            } = G,
            X = Date.now() + J * 1000,
            I = YcA(G.scope);
        n("tengu_oauth_token_refresh_success", {});
        let W = await fO1(Z);
        if (b1().oauthAccount) {
            let V = {};
            if (W.displayName !== void 0) V.displayName = W.displayName;
            if (typeof W.hasExtraUsageEnabled === "boolean") V.hasExtraUsageEnabled = W.hasExtraUsageEnabled;
            if (Object.keys(V).length > 0) d0((H) => ({
                ...H,
                oauthAccount: H.oauthAccount ? {
                    ...H.oauthAccount,
                    ...V
                } : H.oauthAccount
            }))
        }
        return {
            accessToken: Z,
            refreshToken: Y,
            expiresAt: X,
            scopes: I,
            subscriptionType: W.subscriptionType,
            rateLimitTier: W.rateLimitTier
        }
    } catch (B) {
        throw n("tengu_oauth_token_refresh_failure", {
            error: B.message
        }), B
    }
}

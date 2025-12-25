class fxA {
    codeVerifier;
    authCodeListener = null;
    port = null;
    manualAuthCodeResolver = null;
    constructor() {
        this.codeVerifier = IJ2()
    }
    async startOAuthFlow(A, Q) {
        this.authCodeListener = new NJ0, this.port = await this.authCodeListener.start();
        let B = WJ2(this.codeVerifier),
            G = KJ2(),
            Z = {
                codeChallenge: B,
                state: G,
                port: this.port,
                loginWithClaudeAi: Q?.loginWithClaudeAi,
                inferenceOnly: Q?.inferenceOnly,
                orgUUID: Q?.orgUUID
            },
            Y = kO1({
                ...Z,
                isManual: !0
            }),
            J = kO1({
                ...Z,
                isManual: !1
            }),
            X = await this.waitForAuthorizationCode(G, async () => {
                await A(Y), await F5(J)
            }),
            I = this.authCodeListener?.hasPendingResponse() ?? !1;
        n("tengu_oauth_auth_code_received", {
            automatic: I
        });
        try {
            let W = await BIQ(X, G, this.codeVerifier, this.port, !I, Q?.expiresIn);
            await MV0({
                clearOnboarding: !1
            });
            let K = await fO1(W.access_token);
            if (W.account) hO1({
                accountUuid: W.account.uuid,
                emailAddress: W.account.email_address,
                organizationUuid: W.organization?.uuid,
                displayName: K.displayName,
                hasExtraUsageEnabled: K.hasExtraUsageEnabled ?? void 0
            });
            if (I) {
                let V = YcA(W.scope);
                this.authCodeListener?.handleSuccessRedirect(V)
            }
            return this.formatTokens(W, K.subscriptionType, K.rateLimitTier)
        } catch (W) {
            if (I) this.authCodeListener?.handleErrorRedirect();
            throw W
        } finally {
            this.authCodeListener?.close()
        }
    }
    async waitForAuthorizationCode(A, Q) {
        return new Promise((B, G) => {
            this.manualAuthCodeResolver = B, this.authCodeListener?.waitForAuthorization(A, Q).then((Z) => {
                this.manualAuthCodeResolver = null, B(Z)
            }).catch((Z) => {
                this.manualAuthCodeResolver = null, G(Z)
            })
        })
    }
    handleManualAuthCodeInput(A) {
        if (this.manualAuthCodeResolver) this.manualAuthCodeResolver(A.authorizationCode), this.manualAuthCodeResolver = null, this.authCodeListener?.close()
    }
    formatTokens(A, Q, B) {
        return {
            accessToken: A.access_token,
            refreshToken: A.refresh_token,
            expiresAt: Date.now() + A.expires_in * 1000,
            scopes: YcA(A.scope),
            subscriptionType: Q,
            rateLimitTier: B
        }
    }
    cleanup() {
        this.authCodeListener?.close(), this.manualAuthCodeResolver = null
    }
}

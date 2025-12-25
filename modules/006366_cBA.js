class cBA {
    serverName;
    serverConfig;
    redirectUri;
    handleRedirection;
    _codeVerifier;
    _authorizationUrl;
    _state;
    _scopes;
    _metadata;
    _refreshInProgress;
    constructor(A, Q, B = k02(), G = !1) {
        this.serverName = A, this.serverConfig = Q, this.redirectUri = B, this.handleRedirection = G
    }
    get redirectUrl() {
        return this.redirectUri
    }
    get authorizationUrl() {
        return this._authorizationUrl
    }
    get clientMetadata() {
        let A = {
                client_name: `Claude Code (${this.serverName})`,
                redirect_uris: [this.redirectUri],
                grant_types: ["authorization_code", "refresh_token"],
                response_types: ["code"],
                token_endpoint_auth_method: "none"
            },
            Q = h50(this._metadata);
        if (Q) A.scope = Q, QQ(this.serverName, `Using scope from metadata: ${A.scope}`);
        return A
    }
    setMetadata(A) {
        this._metadata = A
    }
    async state() {
        if (!this._state) this._state = Te3(32).toString("base64url"), QQ(this.serverName, "Generated new OAuth state");
        return this._state
    }
    async clientInformation() {
        let Q = tq().read(),
            B = pBA(this.serverName, this.serverConfig),
            G = Q?.mcpOAuth?.[B];
        if (G?.clientId) return QQ(this.serverName, "Found client info"), {
            client_id: G.clientId,
            client_secret: G.clientSecret
        };
        QQ(this.serverName, "No client info found");
        return
    }
    async saveClientInformation(A) {
        let Q = tq(),
            B = Q.read() || {},
            G = pBA(this.serverName, this.serverConfig),
            Z = {
                ...B,
                mcpOAuth: {
                    ...B.mcpOAuth,
                    [G]: {
                        ...B.mcpOAuth?.[G],
                        serverName: this.serverName,
                        serverUrl: this.serverConfig.url,
                        clientId: A.client_id,
                        clientSecret: A.client_secret,
                        accessToken: B.mcpOAuth?.[G]?.accessToken || "",
                        expiresAt: B.mcpOAuth?.[G]?.expiresAt || 0
                    }
                }
            };
        Q.update(Z)
    }
    async tokens() {
        let Q = tq().read(),
            B = pBA(this.serverName, this.serverConfig),
            G = Q?.mcpOAuth?.[B];
        if (!G) {
            QQ(this.serverName, "No token data found");
            return
        }
        let Z = (G.expiresAt - Date.now()) / 1000;
        if (Z <= 0 && !G.refreshToken) {
            QQ(this.serverName, "Token expired without refresh token");
            return
        }
        if (Z <= 300 && G.refreshToken) {
            if (!this._refreshInProgress) QQ(this.serverName, `Token expires in ${Math.floor(Z)}s, attempting proactive refresh`), this._refreshInProgress = this.refreshAuthorization(G.refreshToken).finally(() => {
                this._refreshInProgress = void 0
            });
            else QQ(this.serverName, "Token refresh already in progress, reusing existing promise");
            try {
                let J = await this._refreshInProgress;
                if (J) return QQ(this.serverName, "Token refreshed successfully"), J;
                QQ(this.serverName, "Token refresh failed, returning current tokens")
            } catch (J) {
                QQ(this.serverName, `Token refresh error: ${J instanceof Error?J.message:String(J)}`)
            }
        }
        let Y = {
            access_token: G.accessToken,
            refresh_token: G.refreshToken,
            expires_in: Z,
            scope: G.scope,
            token_type: "Bearer"
        };
        return QQ(this.serverName, "Returning tokens"), QQ(this.serverName, `Token length: ${Y.access_token?.length}`), QQ(this.serverName, `Has refresh token: ${!!Y.refresh_token}`), QQ(this.serverName, `Expires in: ${Math.floor(Z)}s`), Y
    }
    async saveTokens(A) {
        let Q = tq(),
            B = Q.read() || {},
            G = pBA(this.serverName, this.serverConfig);
        QQ(this.serverName, "Saving tokens"), QQ(this.serverName, `Token expires in: ${A.expires_in}`), QQ(this.serverName, `Has refresh token: ${!!A.refresh_token}`);
        let Z = {
            ...B,
            mcpOAuth: {
                ...B.mcpOAuth,
                [G]: {
                    ...B.mcpOAuth?.[G],
                    serverName: this.serverName,
                    serverUrl: this.serverConfig.url,
                    accessToken: A.access_token,
                    refreshToken: A.refresh_token,
                    expiresAt: Date.now() + (A.expires_in || 3600) * 1000,
                    scope: A.scope
                }
            }
        };
        Q.update(Z)
    }
    async redirectToAuthorization(A) {
        this._authorizationUrl = A.toString();
        let Q = A.searchParams.get("scope");
        if (QQ(this.serverName, `Authorization URL: ${A.toString()}`), QQ(this.serverName, `Scopes in URL: ${Q||"NOT FOUND"}`), Q) this._scopes = Q, QQ(this.serverName, `Captured scopes from authorization URL: ${Q}`);
        else {
            let Z = h50(this._metadata);
            if (Z) this._scopes = Z, QQ(this.serverName, `Using scopes from metadata: ${Z}`);
            else QQ(this.serverName, "No scopes available from URL or metadata")
        }
        if (!this.handleRedirection) {
            QQ(this.serverName, "Redirection handling is disabled, skipping redirect");
            return
        }
        let B = A.toString();
        if (!B.startsWith("http://") && !B.startsWith("https://")) throw Error("Invalid authorization URL: must use http:// or https:// scheme");
        if (QQ(this.serverName, "Redirecting to authorization URL"), QQ(this.serverName, `Authorization URL: ${B}`), QQ(this.serverName, `Opening authorization URL: ${B}`), !await F5(B)) QQ(this.serverName, "Browser didn't open automatically. URL is shown in UI.")
    }
    async saveCodeVerifier(A) {
        QQ(this.serverName, "Saving code verifier"), this._codeVerifier = A
    }
    async codeVerifier() {
        if (!this._codeVerifier) throw QQ(this.serverName, "No code verifier saved"), Error("No code verifier saved");
        return QQ(this.serverName, "Returning code verifier"), this._codeVerifier
    }
    async refreshAuthorization(A) {
        try {
            QQ(this.serverName, "Starting token refresh");
            let Q = await $TA(new URL(this.serverConfig.url));
            if (!Q) {
                QQ(this.serverName, "Failed to discover OAuth metadata");
                return
            }
            let B = await this.clientInformation();
            if (!B) {
                QQ(this.serverName, "No client information available for refresh");
                return
            }
            let G = await c30(new URL(this.serverConfig.url), {
                metadata: Q,
                clientInformation: B,
                refreshToken: A,
                resource: new URL(this.serverConfig.url)
            });
            if (G) return QQ(this.serverName, "Token refresh successful, saving new tokens"), await this.saveTokens(G), G;
            QQ(this.serverName, "Token refresh returned no tokens");
            return
        } catch (Q) {
            QQ(this.serverName, `Token refresh failed: ${Q instanceof Error?Q.message:String(Q)}`);
            return
        }
    }
}


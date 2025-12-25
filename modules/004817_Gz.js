class Gz {
    constructor(A, Q) {
        this.config = nvB(A), this.logger = new Jw(this.config.loggerOptions, EB1, RXA), this.cryptoUtils = this.config.cryptoInterface, this.cacheManager = this.config.storageInterface, this.networkClient = this.config.networkInterface, this.serverTelemetryManager = this.config.serverTelemetryManager, this.authority = this.config.authOptions.authority, this.performanceClient = Q
    }
    createTokenRequestHeaders(A) {
        let Q = {};
        if (Q[MY.CONTENT_TYPE] = c0.URL_FORM_CONTENT_TYPE, !this.config.systemOptions.preventCorsPreflight && A) switch (A.type) {
            case dC.HOME_ACCOUNT_ID:
                try {
                    let B = cv(A.credential);
                    Q[MY.CCS_HEADER] = `Oid:${B.uid}@${B.utid}`
                } catch (B) {
                    this.logger.verbose("Could not parse home account ID for CCS Header: " + B)
                }
                break;
            case dC.UPN:
                Q[MY.CCS_HEADER] = `UPN: ${A.credential}`;
                break
        }
        return Q
    }
    async executePostToTokenEndpoint(A, Q, B, G, Z, Y) {
        if (Y) this.performanceClient?.addQueueMeasurement(Y, Z);
        let J = await this.sendPostRequest(G, A, {
            body: Q,
            headers: B
        }, Z);
        if (this.config.serverTelemetryManager && J.status < 500 && J.status !== 429) this.config.serverTelemetryManager.clearTelemetryCache();
        return J
    }
    async sendPostRequest(A, Q, B, G) {
        Ou.preProcess(this.cacheManager, A, G);
        let Z;
        try {
            Z = await D5(this.networkClient.sendPostRequestAsync.bind(this.networkClient), O0.NetworkClientSendPostRequestAsync, this.logger, this.performanceClient, G)(Q, B);
            let Y = Z.headers || {};
            this.performanceClient?.addFields({
                refreshTokenSize: Z.body.refresh_token?.length || 0,
                httpVerToken: Y[MY.X_MS_HTTP_VERSION] || "",
                requestId: Y[MY.X_MS_REQUEST_ID] || ""
            }, G)
        } catch (Y) {
            if (Y instanceof mB1) {
                let J = Y.responseHeaders;
                if (J) this.performanceClient?.addFields({
                    httpVerToken: J[MY.X_MS_HTTP_VERSION] || "",
                    requestId: J[MY.X_MS_REQUEST_ID] || "",
                    contentTypeHeader: J[MY.CONTENT_TYPE] || void 0,
                    contentLengthHeader: J[MY.CONTENT_LENGTH] || void 0,
                    httpStatus: Y.httpStatus
                }, G);
                throw Y.error
            }
            if (Y instanceof _6) throw Y;
            else throw YQ(ZQA)
        }
        return Ou.postProcess(this.cacheManager, A, Z, G), Z
    }
    async updateAuthority(A, Q) {
        this.performanceClient?.addQueueMeasurement(O0.UpdateTokenEndpointAuthority, Q);
        let B = `https://${A}/${this.authority.tenant}/`,
            G = await iA0(B, this.networkClient, this.cacheManager, this.authority.options, this.logger, Q, this.performanceClient);
        this.authority = G
    }
    createTokenQueryParameters(A) {
        let Q = new Map;
        if (A.embeddedClientId) Nu(Q, this.config.authOptions.clientId, this.config.authOptions.redirectUri);
        if (A.tokenQueryParameters) qu(Q, A.tokenQueryParameters);
        return bQA(Q, A.correlationId), SQA(Q, A.correlationId, this.performanceClient), lv(Q)
    }
}

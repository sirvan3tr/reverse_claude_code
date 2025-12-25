class Kw {
    constructor(A, Q, B, G, Z) {
        this.logger = A, this.nodeStorage = Q, this.networkClient = B, this.cryptoProvider = G, this.disableInternalRetries = Z
    }
    async getServerTokenResponseAsync(A, Q, B, G) {
        return this.getServerTokenResponse(A)
    }
    getServerTokenResponse(A) {
        let Q, B;
        if (A.body.expires_on) {
            if (GuB(A.body.expires_on)) A.body.expires_on = new Date(A.body.expires_on).getTime() / 1000;
            if (B = A.body.expires_on - eY.nowSeconds(), B > 7200) Q = B / 2
        }
        return {
            status: A.status,
            access_token: A.body.access_token,
            expires_in: B,
            scope: A.body.resource,
            token_type: A.body.token_type,
            refresh_in: Q,
            correlation_id: A.body.correlation_id || A.body.correlationId,
            error: typeof A.body.error === "string" ? A.body.error : A.body.error?.code,
            error_description: A.body.message || (typeof A.body.error === "string" ? A.body.error_description : A.body.error?.message),
            error_codes: A.body.error_codes,
            timestamp: A.body.timestamp,
            trace_id: A.body.trace_id
        }
    }
    async acquireTokenWithManagedIdentity(A, Q, B, G) {
        let Z = this.createRequest(A.resource, Q);
        if (A.revokedTokenSha256Hash) this.logger.info(`[Managed Identity] The following claims are present in the request: ${A.claims}`), Z.queryParameters[RK.SHA256_TOKEN_TO_REFRESH] = A.revokedTokenSha256Hash;
        if (A.clientCapabilities?.length) {
            let H = A.clientCapabilities.toString();
            this.logger.info(`[Managed Identity] The following client capabilities are present in the request: ${H}`), Z.queryParameters[RK.XMS_CC] = H
        }
        let Y = Z.headers;
        Y[MY.CONTENT_TYPE] = c0.URL_FORM_CONTENT_TYPE;
        let J = {
            headers: Y
        };
        if (Object.keys(Z.bodyParameters).length) J.body = Z.computeParametersBodyString();
        let X = this.disableInternalRetries ? this.networkClient : new A00(this.networkClient, Z.retryPolicy, this.logger),
            I = eY.nowSeconds(),
            W;
        try {
            if (Z.httpMethod === AJ.POST) W = await X.sendPostRequestAsync(Z.computeUri(), J);
            else W = await X.sendGetRequestAsync(Z.computeUri(), J)
        } catch (H) {
            if (H instanceof _6) throw H;
            else throw YQ(EZ.networkError)
        }
        let K = new CI(Q.id, this.nodeStorage, this.cryptoProvider, this.logger, null, null),
            V = await this.getServerTokenResponseAsync(W, X, Z, J);
        return K.validateTokenResponse(V, G), K.handleServerTokenResponse(V, B, I, A)
    }
    getManagedIdentityUserAssignedIdQueryParameterKey(A, Q, B) {
        switch (A) {
            case jX.USER_ASSIGNED_CLIENT_ID:
                return this.logger.info(`[Managed Identity] [API version ${B?"2017+":"2019+"}] Adding user assigned client id to the request.`), B ? iQA.MANAGED_IDENTITY_CLIENT_ID_2017 : iQA.MANAGED_IDENTITY_CLIENT_ID;
            case jX.USER_ASSIGNED_RESOURCE_ID:
                return this.logger.info("[Managed Identity] Adding user assigned resource id to the request."), Q ? iQA.MANAGED_IDENTITY_RESOURCE_ID_IMDS : iQA.MANAGED_IDENTITY_RESOURCE_ID_NON_IMDS;
            case jX.USER_ASSIGNED_OBJECT_ID:
                return this.logger.info("[Managed Identity] Adding user assigned object id to the request."), iQA.MANAGED_IDENTITY_OBJECT_ID;
            default:
                throw FW(tn)
        }
    }
}

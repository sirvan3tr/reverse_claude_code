class WB1 {
    constructor(A = {}) {
        var Q, B;
        if (this._requestContentType = A.requestContentType, this._endpoint = (Q = A.endpoint) !== null && Q !== void 0 ? Q : A.baseUri, A.baseUri) MvB.warning("The baseUri option for SDK Clients has been deprecated, please use endpoint instead.");
        if (this._allowInsecureConnection = A.allowInsecureConnection, this._httpClient = A.httpClient || wvB(), this.pipeline = A.pipeline || mU3(A), (B = A.additionalPolicies) === null || B === void 0 ? void 0 : B.length)
            for (let {
                    policy: G,
                    position: Z
                }
                of A.additionalPolicies) {
                let Y = Z === "perRetry" ? "Sign" : void 0;
                this.pipeline.addPolicy(G, {
                    afterPhase: Y
                })
            }
    }
    async sendRequest(A) {
        return this.pipeline.sendRequest(this._httpClient, A)
    }
    async sendOperationRequest(A, Q) {
        let B = Q.baseUrl || this._endpoint;
        if (!B) throw Error("If operationSpec.baseUrl is not specified, then the ServiceClient must have a endpoint string property that contains the base URL to use.");
        let G = LvB(B, Q, A, this),
            Z = gT({
                url: G
            });
        Z.method = Q.httpMethod;
        let Y = Ku(Z);
        Y.operationSpec = Q, Y.operationArguments = A;
        let J = Q.contentType || this._requestContentType;
        if (J && Q.requestBody) Z.headers.set("Content-Type", J);
        let X = A.options;
        if (X) {
            let I = X.requestOptions;
            if (I) {
                if (I.timeout) Z.timeout = I.timeout;
                if (I.onUploadProgress) Z.onUploadProgress = I.onUploadProgress;
                if (I.onDownloadProgress) Z.onDownloadProgress = I.onDownloadProgress;
                if (I.shouldDeserialize !== void 0) Y.shouldDeserialize = I.shouldDeserialize;
                if (I.allowInsecureConnection) Z.allowInsecureConnection = !0
            }
            if (X.abortSignal) Z.abortSignal = X.abortSignal;
            if (X.tracingOptions) Z.tracingOptions = X.tracingOptions
        }
        if (this._allowInsecureConnection) Z.allowInsecureConnection = !0;
        if (Z.streamResponseStatusCodes === void 0) Z.streamResponseStatusCodes = EvB(Q);
        try {
            let I = await this.sendRequest(Z),
                W = Tt1(I, Q.responses[I.status]);
            if (X === null || X === void 0 ? void 0 : X.onResponse) X.onResponse(I, W);
            return W
        } catch (I) {
            if (typeof I === "object" && (I === null || I === void 0 ? void 0 : I.response)) {
                let W = I.response,
                    K = Tt1(W, Q.responses[I.statusCode] || Q.responses.default);
                if (I.details = K, X === null || X === void 0 ? void 0 : X.onResponse) X.onResponse(W, K, I)
            }
            throw I
        }
    }
}


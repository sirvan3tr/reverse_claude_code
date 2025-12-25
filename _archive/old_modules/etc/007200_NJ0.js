class NJ0 {
    localServer;
    port = 0;
    promiseResolver = null;
    promiseRejecter = null;
    expectedState = null;
    pendingResponse = null;
    callbackPath;
    constructor(A = "/callback") {
        this.localServer = JJ2.createServer(), this.callbackPath = A
    }
    async start(A) {
        return new Promise((Q, B) => {
            this.localServer.once("error", (G) => {
                B(Error(`Failed to start OAuth callback server: ${G.message}`))
            }), this.localServer.listen(A ?? 0, "localhost", () => {
                let G = this.localServer.address();
                this.port = G.port, Q(this.port)
            })
        })
    }
    getPort() {
        return this.port
    }
    hasPendingResponse() {
        return this.pendingResponse !== null
    }
    async waitForAuthorization(A, Q) {
        return new Promise((B, G) => {
            this.promiseResolver = B, this.promiseRejecter = G, this.expectedState = A, this.startLocalListener(Q)
        })
    }
    handleSuccessRedirect(A, Q) {
        if (!this.pendingResponse) return;
        if (Q) {
            Q(this.pendingResponse, A), this.pendingResponse = null, n("tengu_oauth_automatic_redirect", {
                custom_handler: !0
            });
            return
        }
        let B = Ch(A) ? D9().CLAUDEAI_SUCCESS_URL : D9().CONSOLE_SUCCESS_URL;
        this.pendingResponse.writeHead(302, {
            Location: B
        }), this.pendingResponse.end(), this.pendingResponse = null, n("tengu_oauth_automatic_redirect", {})
    }
    handleErrorRedirect() {
        if (!this.pendingResponse) return;
        let A = D9().CLAUDEAI_SUCCESS_URL;
        this.pendingResponse.writeHead(302, {
            Location: A
        }), this.pendingResponse.end(), this.pendingResponse = null, n("tengu_oauth_automatic_redirect_error", {})
    }
    startLocalListener(A) {
        this.localServer.on("request", this.handleRedirect.bind(this)), this.localServer.on("error", this.handleError.bind(this)), A()
    }
    handleRedirect(A, Q) {
        let B = new URL(A.url || "", `http://${A.headers.host||"localhost"}`);
        if (B.pathname !== this.callbackPath) {
            Q.writeHead(404), Q.end();
            return
        }
        let G = B.searchParams.get("code") ?? void 0,
            Z = B.searchParams.get("state") ?? void 0;
        this.validateAndRespond(G, Z, Q)
    }
    validateAndRespond(A, Q, B) {
        if (!A) {
            B.writeHead(400), B.end("Authorization code not found"), this.reject(Error("No authorization code received"));
            return
        }
        if (Q !== this.expectedState) {
            B.writeHead(400), B.end("Invalid state parameter"), this.reject(Error("Invalid state parameter"));
            return
        }
        this.pendingResponse = B, this.resolve(A)
    }
    handleError(A) {
        t(A), this.close(), this.reject(A)
    }
    resolve(A) {
        if (this.promiseResolver) this.promiseResolver(A), this.promiseResolver = null, this.promiseRejecter = null
    }
    reject(A) {
        if (this.promiseRejecter) this.promiseRejecter(A), this.promiseResolver = null, this.promiseRejecter = null
    }
    close() {
        if (this.pendingResponse) this.handleErrorRedirect();
        if (this.localServer) this.localServer.removeAllListeners(), this.localServer.close()
    }
}

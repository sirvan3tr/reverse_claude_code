class s10 {
    async listenForAuthCode(A, Q) {
        if (this.server) throw aJ.createLoopbackServerAlreadyExistsError();
        return new Promise((B, G) => {
            this.server = Yj3.createServer((Z, Y) => {
                let J = Z.url;
                if (!J) {
                    Y.end(Q || "Error occurred loading redirectUrl"), G(aJ.createUnableToLoadRedirectUrlError());
                    return
                } else if (J === c0.FORWARD_SLASH) {
                    Y.end(A || "Auth code was successfully acquired. You can close this window now.");
                    return
                }
                let X = this.getRedirectUri(),
                    I = new URL(J, X),
                    W = CF.getDeserializedResponse(I.search) || {};
                if (W.code) Y.writeHead(R6.REDIRECT, {
                    location: X
                }), Y.end();
                if (W.error) Y.end(Q || `Error occurred: ${W.error}`);
                B(W)
            }), this.server.listen(0, "127.0.0.1")
        })
    }
    getRedirectUri() {
        if (!this.server || !this.server.listening) throw aJ.createNoLoopbackServerExistsError();
        let A = this.server.address();
        if (!A || typeof A === "string" || !A.port) throw this.closeServer(), aJ.createInvalidLoopbackAddressTypeError();
        let Q = A && A.port;
        return `${iC.HTTP_PROTOCOL}${iC.LOCALHOST}:${Q}`
    }
    closeServer() {
        if (this.server) {
            if (this.server.close(), typeof this.server.closeAllConnections === "function") this.server.closeAllConnections();
            this.server.unref(), this.server = void 0
        }
    }
}

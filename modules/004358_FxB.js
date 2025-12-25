class FxB {
    constructor() {
        this.cachedHttpsAgents = new WeakMap
    }
    async sendRequest(A) {
        var Q, B, G;
        let Z = new AbortController,
            Y;
        if (A.abortSignal) {
            if (A.abortSignal.aborted) throw new Tn("The operation was aborted. Request has already been canceled.");
            Y = (V) => {
                if (V.type === "abort") Z.abort()
            }, A.abortSignal.addEventListener("abort", Y)
        }
        let J;
        if (A.timeout > 0) J = setTimeout(() => {
            let V = new hv;
            fT.info(`request to '${V.sanitizeUrl(A.url)}' timed out. canceling...`), Z.abort()
        }, A.timeout);
        let X = A.headers.get("Accept-Encoding"),
            I = (X === null || X === void 0 ? void 0 : X.includes("gzip")) || (X === null || X === void 0 ? void 0 : X.includes("deflate")),
            W = typeof A.body === "function" ? A.body() : A.body;
        if (W && !A.headers.has("Content-Length")) {
            let V = K$3(W);
            if (V !== null) A.headers.set("Content-Length", V)
        }
        let K;
        try {
            if (W && A.onUploadProgress) {
                let z = A.onUploadProgress,
                    $ = new ht1(z);
                if ($.on("error", (L) => {
                        fT.error("Error in upload progress", L)
                    }), IMA(W)) W.pipe($);
                else $.end(W);
                W = $
            }
            let V = await this.makeRequest(A, Z, W);
            if (J !== void 0) clearTimeout(J);
            let H = X$3(V),
                F = {
                    status: (Q = V.statusCode) !== null && Q !== void 0 ? Q : 0,
                    headers: H,
                    request: A
                };
            if (A.method === "HEAD") return V.resume(), F;
            K = I ? I$3(V, H) : V;
            let E = A.onDownloadProgress;
            if (E) {
                let z = new ht1(E);
                z.on("error", ($) => {
                    fT.error("Error in download progress", $)
                }), K.pipe(z), K = z
            }
            if (((B = A.streamResponseStatusCodes) === null || B === void 0 ? void 0 : B.has(Number.POSITIVE_INFINITY)) || ((G = A.streamResponseStatusCodes) === null || G === void 0 ? void 0 : G.has(F.status))) F.readableStreamBody = K;
            else F.bodyAsText = await W$3(K);
            return F
        } finally {
            if (A.abortSignal && Y) {
                let V = Promise.resolve();
                if (IMA(W)) V = HxB(W);
                let H = Promise.resolve();
                if (IMA(K)) H = HxB(K);
                Promise.all([V, H]).then(() => {
                    var D;
                    if (Y)(D = A.abortSignal) === null || D === void 0 || D.removeEventListener("abort", Y)
                }).catch((D) => {
                    fT.warning("Error when cleaning up abortListener on httpRequest", D)
                })
            }
        }
    }
    makeRequest(A, Q, B) {
        var G;
        let Z = new URL(A.url),
            Y = Z.protocol !== "https:";
        if (Y && !A.allowInsecureConnection) throw Error(`Cannot connect to ${A.url} while allowInsecureConnection is false.`);
        let J = (G = A.agent) !== null && G !== void 0 ? G : this.getOrCreateAgent(A, Y),
            X = Object.assign({
                agent: J,
                hostname: Z.hostname,
                path: `${Z.pathname}${Z.search}`,
                port: Z.port,
                method: A.method,
                headers: A.headers.toJSON({
                    preserveCase: !0
                })
            }, A.requestOverrides);
        return new Promise((I, W) => {
            let K = Y ? KXA.request(X, I) : VXA.request(X, I);
            if (K.once("error", (V) => {
                    var H;
                    W(new Gw(V.message, {
                        code: (H = V.code) !== null && H !== void 0 ? H : Gw.REQUEST_SEND_ERROR,
                        request: A
                    }))
                }), Q.signal.addEventListener("abort", () => {
                    let V = new Tn("The operation was aborted. Rejecting from abort signal callback while making request.");
                    K.destroy(V), W(V)
                }), B && IMA(B)) B.pipe(K);
            else if (B)
                if (typeof B === "string" || Buffer.isBuffer(B)) K.end(B);
                else if (DxB(B)) K.end(ArrayBuffer.isView(B) ? Buffer.from(B.buffer) : Buffer.from(B));
            else fT.error("Unrecognized body type", B), W(new Gw("Unrecognized body type"));
            else K.end()
        })
    }
    getOrCreateAgent(A, Q) {
        var B;
        let G = A.disableKeepAlive;
        if (Q) {
            if (G) return KXA.globalAgent;
            if (!this.cachedHttpAgent) this.cachedHttpAgent = new KXA.Agent({
                keepAlive: !0
            });
            return this.cachedHttpAgent
        } else {
            if (G && !A.tlsSettings) return VXA.globalAgent;
            let Z = (B = A.tlsSettings) !== null && B !== void 0 ? B : J$3,
                Y = this.cachedHttpsAgents.get(Z);
            if (Y && Y.options.keepAlive === !G) return Y;
            return fT.info("No cached TLS Agent exist, creating a new Agent"), Y = new VXA.Agent(Object.assign({
                keepAlive: !G
            }, Z)), this.cachedHttpsAgents.set(Z, Y), Y
        }
    }
}


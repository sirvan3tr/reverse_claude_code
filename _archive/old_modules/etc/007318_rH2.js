var rH2 = U((aH2) => {
    Object.defineProperty(aH2, "__esModule", {
        value: !0
    });
    aH2.createHttpExporterTransport = void 0;
    var UF5 = iH2();
    class nH2 {
        _parameters;
        _utils = null;
        constructor(A) {
            this._parameters = A
        }
        async send(A, Q) {
            let {
                agent: B,
                request: G
            } = await this._loadUtils(), Z = await this._parameters.headers();
            return new Promise((Y) => {
                (0, UF5.sendWithHttp)(G, this._parameters.url, Z, this._parameters.compression, this._parameters.userAgent, B, A, (J) => {
                    Y(J)
                }, Q)
            })
        }
        shutdown() {}
        async _loadUtils() {
            let A = this._utils;
            if (A === null) {
                let Q = new URL(this._parameters.url).protocol,
                    [B, G] = await Promise.all([this._parameters.agentFactory(Q), wF5(Q)]);
                A = this._utils = {
                    agent: B,
                    request: G
                }
            }
            return A
        }
    }
    async function wF5(A) {
        let Q = A === "http:" ? import("http") : import("https"),
            {
                request: B
            } = await Q;
        return B
    }

    function qF5(A) {
        return new nH2(A)
    }
    aH2.createHttpExporterTransport = qF5
});

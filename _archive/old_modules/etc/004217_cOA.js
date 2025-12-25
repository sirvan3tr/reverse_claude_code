var cOA = U((TjB) => {
    Object.defineProperty(TjB, "__esModule", {
        value: !0
    });
    TjB.DefaultTransporter = void 0;
    var FF3 = TT(),
        EF3 = _jB(),
        zF3 = tr1(),
        jjB = "google-api-nodejs-client";
    class pOA {
        constructor() {
            this.instance = new FF3.Gaxios
        }
        configure(A = {}) {
            if (A.headers = A.headers || {}, typeof window > "u") {
                let Q = A.headers["User-Agent"];
                if (!Q) A.headers["User-Agent"] = pOA.USER_AGENT;
                else if (!Q.includes(`${jjB}/`)) A.headers["User-Agent"] = `${Q} ${pOA.USER_AGENT}`;
                if (!A.headers["x-goog-api-client"]) {
                    let B = process.version.replace(/^v/, "");
                    A.headers["x-goog-api-client"] = `gl-node/${B}`
                }
            }
            return A
        }
        request(A) {
            return A = this.configure(A), (0, EF3.validate)(A), this.instance.request(A).catch((Q) => {
                throw this.processError(Q)
            })
        }
        get defaults() {
            return this.instance.defaults
        }
        set defaults(A) {
            this.instance.defaults = A
        }
        processError(A) {
            let Q = A.response,
                B = A,
                G = Q ? Q.data : null;
            if (Q && G && G.error && Q.status !== 200)
                if (typeof G.error === "string") B.message = G.error, B.status = Q.status;
                else if (Array.isArray(G.error.errors)) B.message = G.error.errors.map((Z) => Z.message).join(`
`), B.code = G.error.code, B.errors = G.error.errors;
            else B.message = G.error.message, B.code = G.error.code;
            else if (Q && Q.status >= 400) B.message = G, B.status = Q.status;
            return B
        }
    }
    TjB.DefaultTransporter = pOA;
    pOA.USER_AGENT = `${jjB}/${zF3.version}`
});

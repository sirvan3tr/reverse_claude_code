var mGQ = U((uGQ) => {
    var {
        _nullishCoalesce: fGQ
    } = CQ();
    Object.defineProperty(uGQ, "__esModule", {
        value: !0
    });
    var hGQ = LA("http");
    LA("https");
    var sx = Symbol("AgentBaseInternalState");
    class gGQ extends hGQ.Agent {
        constructor(A) {
            super(A);
            this[sx] = {}
        }
        isSecureEndpoint(A) {
            if (A) {
                if (typeof A.secureEndpoint === "boolean") return A.secureEndpoint;
                if (typeof A.protocol === "string") return A.protocol === "https:"
            }
            let {
                stack: Q
            } = Error();
            if (typeof Q !== "string") return !1;
            return Q.split(`
`).some((B) => B.indexOf("(https.js:") !== -1 || B.indexOf("node:https:") !== -1)
        }
        createSocket(A, Q, B) {
            let G = {
                ...Q,
                secureEndpoint: this.isSecureEndpoint(Q)
            };
            Promise.resolve().then(() => this.connect(A, G)).then((Z) => {
                if (Z instanceof hGQ.Agent) return Z.addRequest(A, G);
                this[sx].currentSocket = Z, super.createSocket(A, Q, B)
            }, B)
        }
        createConnection() {
            let A = this[sx].currentSocket;
            if (this[sx].currentSocket = void 0, !A) throw Error("No socket was returned in the `connect()` function");
            return A
        }
        get defaultPort() {
            return fGQ(this[sx].defaultPort, () => this.protocol === "https:" ? 443 : 80)
        }
        set defaultPort(A) {
            if (this[sx]) this[sx].defaultPort = A
        }
        get protocol() {
            return fGQ(this[sx].protocol, () => this.isSecureEndpoint() ? "https:" : "http:")
        }
        set protocol(A) {
            if (this[sx]) this[sx].protocol = A
        }
    }
    uGQ.Agent = gGQ
});

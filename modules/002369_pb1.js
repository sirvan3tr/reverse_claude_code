var pb1 = U((WN) => {
    var VbQ = WN && WN.__createBinding || (Object.create ? function(A, Q, B, G) {
            if (G === void 0) G = B;
            var Z = Object.getOwnPropertyDescriptor(Q, B);
            if (!Z || ("get" in Z ? !Q.__esModule : Z.writable || Z.configurable)) Z = {
                enumerable: !0,
                get: function() {
                    return Q[B]
                }
            };
            Object.defineProperty(A, G, Z)
        } : function(A, Q, B, G) {
            if (G === void 0) G = B;
            A[G] = Q[B]
        }),
        b88 = WN && WN.__setModuleDefault || (Object.create ? function(A, Q) {
            Object.defineProperty(A, "default", {
                enumerable: !0,
                value: Q
            })
        } : function(A, Q) {
            A.default = Q
        }),
        HbQ = WN && WN.__importStar || function(A) {
            if (A && A.__esModule) return A;
            var Q = {};
            if (A != null) {
                for (var B in A)
                    if (B !== "default" && Object.prototype.hasOwnProperty.call(A, B)) VbQ(Q, A, B)
            }
            return b88(Q, A), Q
        },
        f88 = WN && WN.__exportStar || function(A, Q) {
            for (var B in A)
                if (B !== "default" && !Object.prototype.hasOwnProperty.call(Q, B)) VbQ(Q, A, B)
        };
    Object.defineProperty(WN, "__esModule", {
        value: !0
    });
    WN.Agent = void 0;
    var h88 = HbQ(LA("net")),
        KbQ = HbQ(LA("http")),
        g88 = LA("https");
    f88(WbQ(), WN);
    var Ty = Symbol("AgentBaseInternalState");
    class DbQ extends KbQ.Agent {
        constructor(A) {
            super(A);
            this[Ty] = {}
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
        incrementSockets(A) {
            if (this.maxSockets === 1 / 0 && this.maxTotalSockets === 1 / 0) return null;
            if (!this.sockets[A]) this.sockets[A] = [];
            let Q = new h88.Socket({
                writable: !1
            });
            return this.sockets[A].push(Q), this.totalSocketCount++, Q
        }
        decrementSockets(A, Q) {
            if (!this.sockets[A] || Q === null) return;
            let B = this.sockets[A],
                G = B.indexOf(Q);
            if (G !== -1) {
                if (B.splice(G, 1), this.totalSocketCount--, B.length === 0) delete this.sockets[A]
            }
        }
        getName(A) {
            if (typeof A.secureEndpoint === "boolean" ? A.secureEndpoint : this.isSecureEndpoint(A)) return g88.Agent.prototype.getName.call(this, A);
            return super.getName(A)
        }
        createSocket(A, Q, B) {
            let G = {
                    ...Q,
                    secureEndpoint: this.isSecureEndpoint(Q)
                },
                Z = this.getName(G),
                Y = this.incrementSockets(Z);
            Promise.resolve().then(() => this.connect(A, G)).then((J) => {
                if (this.decrementSockets(Z, Y), J instanceof KbQ.Agent) try {
                    return J.addRequest(A, G)
                } catch (X) {
                    return B(X)
                }
                this[Ty].currentSocket = J, super.createSocket(A, Q, B)
            }, (J) => {
                this.decrementSockets(Z, Y), B(J)
            })
        }
        createConnection() {
            let A = this[Ty].currentSocket;
            if (this[Ty].currentSocket = void 0, !A) throw Error("No socket was returned in the `connect()` function");
            return A
        }
        get defaultPort() {
            return this[Ty].defaultPort ?? (this.protocol === "https:" ? 443 : 80)
        }
        set defaultPort(A) {
            if (this[Ty]) this[Ty].defaultPort = A
        }
        get protocol() {
            return this[Ty].protocol ?? (this.isSecureEndpoint() ? "https:" : "http:")
        }
        set protocol(A) {
            if (this[Ty]) this[Ty].protocol = A
        }
    }
    WN.Agent = DbQ
});

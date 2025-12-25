var VjB = U((FZ) => {
    var ND3 = FZ && FZ.__createBinding || (Object.create ? function(A, Q, B, G) {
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
        LD3 = FZ && FZ.__setModuleDefault || (Object.create ? function(A, Q) {
            Object.defineProperty(A, "default", {
                enumerable: !0,
                value: Q
            })
        } : function(A, Q) {
            A.default = Q
        }),
        JjB = FZ && FZ.__importStar || function(A) {
            if (A && A.__esModule) return A;
            var Q = {};
            if (A != null) {
                for (var B in A)
                    if (B !== "default" && Object.prototype.hasOwnProperty.call(A, B)) ND3(Q, A, B)
            }
            return LD3(Q, A), Q
        };
    Object.defineProperty(FZ, "__esModule", {
        value: !0
    });
    FZ.env = FZ.DebugLogBackendBase = FZ.placeholder = FZ.AdhocDebugLogger = FZ.LogSeverity = void 0;
    FZ.getNodeBackend = pr1;
    FZ.getDebugBackend = MD3;
    FZ.getStructuredBackend = RD3;
    FZ.setBackend = _D3;
    FZ.log = KjB;
    var OD3 = LA("node:events"),
        gOA = JjB(LA("node:process")),
        XjB = JjB(LA("node:util")),
        mN = YjB(),
        PT;
    (function(A) {
        A.DEFAULT = "DEFAULT", A.DEBUG = "DEBUG", A.INFO = "INFO", A.WARNING = "WARNING", A.ERROR = "ERROR"
    })(PT || (FZ.LogSeverity = PT = {}));
    class KQ1 extends OD3.EventEmitter {
        constructor(A, Q) {
            super();
            this.namespace = A, this.upstream = Q, this.func = Object.assign(this.invoke.bind(this), {
                instance: this,
                on: (B, G) => this.on(B, G)
            }), this.func.debug = (...B) => this.invokeSeverity(PT.DEBUG, ...B), this.func.info = (...B) => this.invokeSeverity(PT.INFO, ...B), this.func.warn = (...B) => this.invokeSeverity(PT.WARNING, ...B), this.func.error = (...B) => this.invokeSeverity(PT.ERROR, ...B), this.func.sublog = (B) => KjB(B, this.func)
        }
        invoke(A, ...Q) {
            if (this.upstream) this.upstream(A, ...Q);
            this.emit("log", A, Q)
        }
        invokeSeverity(A, ...Q) {
            this.invoke({
                severity: A
            }, ...Q)
        }
    }
    FZ.AdhocDebugLogger = KQ1;
    FZ.placeholder = new KQ1("", () => {}).func;
    class uOA {
        constructor() {
            var A;
            this.cached = new Map, this.filters = [], this.filtersSet = !1;
            let Q = (A = gOA.env[FZ.env.nodeEnables]) !== null && A !== void 0 ? A : "*";
            if (Q === "all") Q = "*";
            this.filters = Q.split(",")
        }
        log(A, Q, ...B) {
            try {
                if (!this.filtersSet) this.setFilters(), this.filtersSet = !0;
                let G = this.cached.get(A);
                if (!G) G = this.makeLogger(A), this.cached.set(A, G);
                G(Q, ...B)
            } catch (G) {
                console.error(G)
            }
        }
    }
    FZ.DebugLogBackendBase = uOA;
    class lr1 extends uOA {
        constructor() {
            super(...arguments);
            this.enabledRegexp = /.*/g
        }
        isEnabled(A) {
            return this.enabledRegexp.test(A)
        }
        makeLogger(A) {
            if (!this.enabledRegexp.test(A)) return () => {};
            return (Q, ...B) => {
                var G;
                let Z = `${mN.Colours.green}${A}${mN.Colours.reset}`,
                    Y = `${mN.Colours.yellow}${gOA.pid}${mN.Colours.reset}`,
                    J;
                switch (Q.severity) {
                    case PT.ERROR:
                        J = `${mN.Colours.red}${Q.severity}${mN.Colours.reset}`;
                        break;
                    case PT.INFO:
                        J = `${mN.Colours.magenta}${Q.severity}${mN.Colours.reset}`;
                        break;
                    case PT.WARNING:
                        J = `${mN.Colours.yellow}${Q.severity}${mN.Colours.reset}`;
                        break;
                    default:
                        J = (G = Q.severity) !== null && G !== void 0 ? G : PT.DEFAULT;
                        break
                }
                let X = XjB.formatWithOptions({
                        colors: mN.Colours.enabled
                    }, ...B),
                    I = Object.assign({}, Q);
                delete I.severity;
                let W = Object.getOwnPropertyNames(I).length ? JSON.stringify(I) : "",
                    K = W ? `${mN.Colours.grey}${W}${mN.Colours.reset}` : "";
                console.error("%s [%s|%s] %s%s", Y, Z, J, X, W ? ` ${K}` : "")
            }
        }
        setFilters() {
            let Q = this.filters.join(",").replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, ".*").replace(/,/g, "$|^");
            this.enabledRegexp = new RegExp(`^${Q}$`, "i")
        }
    }

    function pr1() {
        return new lr1
    }
    class IjB extends uOA {
        constructor(A) {
            super();
            this.debugPkg = A
        }
        makeLogger(A) {
            let Q = this.debugPkg(A);
            return (B, ...G) => {
                Q(G[0], ...G.slice(1))
            }
        }
        setFilters() {
            var A;
            let Q = (A = gOA.env.NODE_DEBUG) !== null && A !== void 0 ? A : "";
            gOA.env.NODE_DEBUG = `${Q}${Q?",":""}${this.filters.join(",")}`
        }
    }

    function MD3(A) {
        return new IjB(A)
    }
    class WjB extends uOA {
        constructor(A) {
            var Q;
            super();
            this.upstream = (Q = A) !== null && Q !== void 0 ? Q : new lr1
        }
        makeLogger(A) {
            let Q = this.upstream.makeLogger(A);
            return (B, ...G) => {
                var Z;
                let Y = (Z = B.severity) !== null && Z !== void 0 ? Z : PT.INFO,
                    J = Object.assign({
                        severity: Y,
                        message: XjB.format(...G)
                    }, B),
                    X = JSON.stringify(J);
                Q(B, X)
            }
        }
        setFilters() {
            this.upstream.setFilters()
        }
    }

    function RD3(A) {
        return new WjB(A)
    }
    FZ.env = {
        nodeEnables: "GOOGLE_SDK_NODE_LOGGING"
    };
    var cr1 = new Map,
        QR = void 0;

    function _D3(A) {
        QR = A, cr1.clear()
    }

    function KjB(A, Q) {
        if (!gOA.env[FZ.env.nodeEnables]) return FZ.placeholder;
        if (!A) return FZ.placeholder;
        if (Q) A = `${Q.instance.namespace}:${A}`;
        let G = cr1.get(A);
        if (G) return G.func;
        if (QR === null) return FZ.placeholder;
        else if (QR === void 0) QR = pr1();
        let Z = (() => {
            let Y = void 0;
            return new KQ1(A, (X, ...I) => {
                if (Y !== QR) {
                    if (QR === null) return;
                    else if (QR === void 0) QR = pr1();
                    Y = QR
                }
                QR === null || QR === void 0 || QR.log(A, X, ...I)
            })
        })();
        return cr1.set(A, Z), Z.func
    }
});

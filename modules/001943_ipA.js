var ipA = U((_YQ, jYQ) => {
    var {
        _optionalChain: qM4,
        _optionalChainDelete: OYQ
    } = CQ();
    Object.defineProperty(_YQ, "__esModule", {
        value: !0
    });
    var NM4 = LA("url"),
        Eh = G6(),
        lpA = CQ(),
        zO1 = he(),
        LM4 = LYQ(),
        OM4 = 50,
        MM4 = 5000;

    function CO1(A, ...Q) {
        lpA.logger.log(`[ANR] ${A}`, ...Q)
    }

    function RM4() {
        return lpA.GLOBAL_OBJ
    }

    function _M4() {
        let A = Eh.getGlobalScope().getScopeData();
        return Eh.mergeScopeData(A, Eh.getIsolationScope().getScopeData()), Eh.mergeScopeData(A, Eh.getCurrentScope().getScopeData()), A.attachments = [], A.eventProcessors = [], A
    }

    function jM4() {
        return lpA.dynamicRequire(jYQ, "worker_threads")
    }
    async function TM4(A) {
        let Q = {
                message: "ANR"
            },
            B = {};
        for (let G of A.getEventProcessors()) {
            if (Q === null) break;
            Q = await G(Q, B)
        }
        return qM4([Q, "optionalAccess", (G) => G.contexts]) || {}
    }
    var MYQ = "Anr",
        PM4 = (A = {}) => {
            if (zO1.NODE_VERSION.major < 16 || zO1.NODE_VERSION.major === 16 && zO1.NODE_VERSION.minor < 17) throw Error("ANR detection requires Node 16.17.0 or later");
            let Q, B, G = RM4();
            return G.__SENTRY_GET_SCOPES__ = _M4, {
                name: MYQ,
                setupOnce() {},
                startWorker: () => {
                    if (Q) return;
                    if (B) Q = xM4(B, A)
                },
                stopWorker: () => {
                    if (Q) Q.then((Z) => {
                        Z(), Q = void 0
                    })
                },
                setup(Z) {
                    B = Z, setImmediate(() => this.startWorker())
                }
            }
        },
        RYQ = Eh.defineIntegration(PM4),
        SM4 = Eh.convertIntegrationFnToClass(MYQ, RYQ);
    async function xM4(A, Q) {
        let B = A.getDsn();
        if (!B) return () => {};
        let G = await TM4(A);
        OYQ([G, "access", (K) => K.app, "optionalAccess", (K) => delete K.app_memory]), OYQ([G, "access", (K) => K.device, "optionalAccess", (K) => delete K.free_memory]);
        let Z = A.getOptions(),
            Y = A.getSdkMetadata() || {};
        if (Y.sdk) Y.sdk.integrations = Z.integrations.map((K) => K.name);
        let J = {
            debug: lpA.logger.isEnabled(),
            dsn: B,
            environment: Z.environment || "production",
            release: Z.release,
            dist: Z.dist,
            sdkMetadata: Y,
            appRootPath: Q.appRootPath,
            pollInterval: Q.pollInterval || OM4,
            anrThreshold: Q.anrThreshold || MM4,
            captureStackTrace: !!Q.captureStackTrace,
            staticTags: Q.staticTags || {},
            contexts: G
        };
        if (J.captureStackTrace) {
            let K = LA("inspector");
            if (!K.url()) K.open(0)
        }
        let {
            Worker: X
        } = jM4(), I = new X(new NM4.URL(`data:application/javascript;base64,${LM4.base64WorkerScript}`), {
            workerData: J
        });
        process.on("exit", () => {
            I.terminate()
        });
        let W = setInterval(() => {
            try {
                let K = Eh.getCurrentScope().getSession(),
                    V = K ? {
                        ...K,
                        toJSON: void 0
                    } : void 0;
                I.postMessage({
                    session: V
                })
            } catch (K) {}
        }, J.pollInterval);
        return W.unref(), I.on("message", (K) => {
            if (K === "session-ended") CO1("ANR event sent from ANR worker. Clearing session in this thread."), Eh.getCurrentScope().setSession(void 0)
        }), I.once("error", (K) => {
            clearInterval(W), CO1("ANR worker error", K)
        }), I.once("exit", (K) => {
            clearInterval(W), CO1("ANR worker exit", K)
        }), I.unref(), () => {
            I.terminate(), clearInterval(W)
        }
    }
    _YQ.Anr = SM4;
    _YQ.anrIntegration = RYQ
});

var FO1 = U((wYQ) => {
    var {
        _optionalChain: iO4
    } = CQ();
    Object.defineProperty(wYQ, "__esModule", {
        value: !0
    });
    var fO = G6(),
        pe = CQ(),
        nO4 = YZQ(),
        aO4 = tL1(),
        oO4 = _pA(),
        rO4 = jpA(),
        sO4 = PpA(),
        tO4 = SpA(),
        eO4 = vpA(),
        AM4 = kpA(),
        QM4 = hpA(),
        BM4 = upA(),
        GM4 = mpA(),
        ZM4 = ppA(),
        YM4 = DO1(),
        JM4 = QO1(),
        zYQ = [fO.inboundFiltersIntegration(), fO.functionToStringIntegration(), fO.linkedErrorsIntegration(), fO.requestDataIntegration(), oO4.consoleIntegration(), tO4.httpIntegration(), ZM4.nativeNodeFetchintegration(), QM4.onUncaughtExceptionIntegration(), BM4.onUnhandledRejectionIntegration(), sO4.contextLinesIntegration(), eO4.localVariablesIntegration(), rO4.nodeContextIntegration(), AM4.modulesIntegration()];

    function CYQ(A) {
        let Q = fO.getMainCarrier(),
            B = iO4([Q, "access", (G) => G.__SENTRY__, "optionalAccess", (G) => G.integrations]) || [];
        return [...zYQ, ...B]
    }

    function XM4(A = {}) {
        if (nO4.setNodeAsyncContextStrategy(), A.defaultIntegrations === void 0) A.defaultIntegrations = CYQ();
        if (A.dsn === void 0 && process.env.SENTRY_DSN) A.dsn = process.env.SENTRY_DSN;
        let Q = process.env.SENTRY_TRACES_SAMPLE_RATE;
        if (A.tracesSampleRate === void 0 && Q) {
            let G = parseFloat(Q);
            if (isFinite(G)) A.tracesSampleRate = G
        }
        if (A.release === void 0) {
            let G = $YQ();
            if (G !== void 0) A.release = G;
            else A.autoSessionTracking = !1
        }
        if (A.environment === void 0 && process.env.SENTRY_ENVIRONMENT) A.environment = process.env.SENTRY_ENVIRONMENT;
        if (A.autoSessionTracking === void 0 && A.dsn !== void 0) A.autoSessionTracking = !0;
        if (A.instrumenter === void 0) A.instrumenter = "sentry";
        let B = {
            ...A,
            stackParser: pe.stackParserFromStackParserOptions(A.stackParser || UYQ),
            integrations: fO.getIntegrationsToSetup(A),
            transport: A.transport || JM4.makeNodeTransport
        };
        if (fO.initAndBind(A.clientClass || aO4.NodeClient, B), A.autoSessionTracking) WM4();
        if (KM4(), A.spotlight) {
            let G = fO.getClient();
            if (G && G.addIntegration) {
                let Z = G.getOptions().integrations;
                for (let Y of Z) G.addIntegration(Y);
                G.addIntegration(GM4.spotlightIntegration({
                    sidecarUrl: typeof A.spotlight === "string" ? A.spotlight : void 0
                }))
            }
        }
    }

    function IM4(A) {
        if (A === void 0) return !1;
        let Q = A && A.getOptions();
        if (Q && Q.autoSessionTracking !== void 0) return Q.autoSessionTracking;
        return !1
    }

    function $YQ(A) {
        if (process.env.SENTRY_RELEASE) return process.env.SENTRY_RELEASE;
        if (pe.GLOBAL_OBJ.SENTRY_RELEASE && pe.GLOBAL_OBJ.SENTRY_RELEASE.id) return pe.GLOBAL_OBJ.SENTRY_RELEASE.id;
        return process.env.GITHUB_SHA || process.env.COMMIT_REF || process.env.VERCEL_GIT_COMMIT_SHA || process.env.VERCEL_GITHUB_COMMIT_SHA || process.env.VERCEL_GITLAB_COMMIT_SHA || process.env.VERCEL_BITBUCKET_COMMIT_SHA || process.env.ZEIT_GITHUB_COMMIT_SHA || process.env.ZEIT_GITLAB_COMMIT_SHA || process.env.ZEIT_BITBUCKET_COMMIT_SHA || process.env.CF_PAGES_COMMIT_SHA || A
    }
    var UYQ = pe.createStackParser(pe.nodeStackLineParser(YM4.createGetModuleFromFilename()));

    function WM4() {
        fO.startSession(), process.on("beforeExit", () => {
            let A = fO.getIsolationScope().getSession();
            if (A && !["exited", "crashed"].includes(A.status)) fO.endSession()
        })
    }

    function KM4() {
        let A = (process.env.SENTRY_USE_ENVIRONMENT || "").toLowerCase();
        if (!["false", "n", "no", "off", "0"].includes(A)) {
            let Q = process.env.SENTRY_TRACE,
                B = process.env.SENTRY_BAGGAGE,
                G = pe.propagationContextFromHeaders(Q, B);
            fO.getCurrentScope().setPropagationContext(G)
        }
    }
    wYQ.defaultIntegrations = zYQ;
    wYQ.defaultStackParser = UYQ;
    wYQ.getDefaultIntegrations = CYQ;
    wYQ.getSentryRelease = $YQ;
    wYQ.init = XM4;
    wYQ.isAutoSessionTrackingEnabled = IM4
});

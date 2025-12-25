var cx = U((f6Q) => {
    Object.defineProperty(f6Q, "__esModule", {
        value: !0
    });
    var VC = CQ(),
        cI4 = C5A(),
        lN1 = XK(),
        y6Q = RdA(),
        iN1 = $5A(),
        lI4 = TdA(),
        PdA = parseFloat(lI4.SDK_VERSION),
        iI4 = 100;
    class ECA {
        constructor(A, Q, B, G = PdA) {
            this._version = G;
            let Z;
            if (!Q) Z = new y6Q.Scope, Z.setClient(A);
            else Z = Q;
            let Y;
            if (!B) Y = new y6Q.Scope, Y.setClient(A);
            else Y = B;
            if (this._stack = [{
                    scope: Z
                }], A) this.bindClient(A);
            this._isolationScope = Y
        }
        isOlderThan(A) {
            return this._version < A
        }
        bindClient(A) {
            let Q = this.getStackTop();
            if (Q.client = A, Q.scope.setClient(A), A && A.setupIntegrations) A.setupIntegrations()
        }
        pushScope() {
            let A = this.getScope().clone();
            return this.getStack().push({
                client: this.getClient(),
                scope: A
            }), A
        }
        popScope() {
            if (this.getStack().length <= 1) return !1;
            return !!this.getStack().pop()
        }
        withScope(A) {
            let Q = this.pushScope(),
                B;
            try {
                B = A(Q)
            } catch (G) {
                throw this.popScope(), G
            }
            if (VC.isThenable(B)) return B.then((G) => {
                return this.popScope(), G
            }, (G) => {
                throw this.popScope(), G
            });
            return this.popScope(), B
        }
        getClient() {
            return this.getStackTop().client
        }
        getScope() {
            return this.getStackTop().scope
        }
        getIsolationScope() {
            return this._isolationScope
        }
        getStack() {
            return this._stack
        }
        getStackTop() {
            return this._stack[this._stack.length - 1]
        }
        captureException(A, Q) {
            let B = this._lastEventId = Q && Q.event_id ? Q.event_id : VC.uuid4(),
                G = Error("Sentry syntheticException");
            return this.getScope().captureException(A, {
                originalException: A,
                syntheticException: G,
                ...Q,
                event_id: B
            }), B
        }
        captureMessage(A, Q, B) {
            let G = this._lastEventId = B && B.event_id ? B.event_id : VC.uuid4(),
                Z = Error(A);
            return this.getScope().captureMessage(A, Q, {
                originalException: A,
                syntheticException: Z,
                ...B,
                event_id: G
            }), G
        }
        captureEvent(A, Q) {
            let B = Q && Q.event_id ? Q.event_id : VC.uuid4();
            if (!A.type) this._lastEventId = B;
            return this.getScope().captureEvent(A, {
                ...Q,
                event_id: B
            }), B
        }
        lastEventId() {
            return this._lastEventId
        }
        addBreadcrumb(A, Q) {
            let {
                scope: B,
                client: G
            } = this.getStackTop();
            if (!G) return;
            let {
                beforeBreadcrumb: Z = null,
                maxBreadcrumbs: Y = iI4
            } = G.getOptions && G.getOptions() || {};
            if (Y <= 0) return;
            let X = {
                    timestamp: VC.dateTimestampInSeconds(),
                    ...A
                },
                I = Z ? VC.consoleSandbox(() => Z(X, Q)) : X;
            if (I === null) return;
            if (G.emit) G.emit("beforeAddBreadcrumb", I, Q);
            B.addBreadcrumb(I, Y)
        }
        setUser(A) {
            this.getScope().setUser(A), this.getIsolationScope().setUser(A)
        }
        setTags(A) {
            this.getScope().setTags(A), this.getIsolationScope().setTags(A)
        }
        setExtras(A) {
            this.getScope().setExtras(A), this.getIsolationScope().setExtras(A)
        }
        setTag(A, Q) {
            this.getScope().setTag(A, Q), this.getIsolationScope().setTag(A, Q)
        }
        setExtra(A, Q) {
            this.getScope().setExtra(A, Q), this.getIsolationScope().setExtra(A, Q)
        }
        setContext(A, Q) {
            this.getScope().setContext(A, Q), this.getIsolationScope().setContext(A, Q)
        }
        configureScope(A) {
            let {
                scope: Q,
                client: B
            } = this.getStackTop();
            if (B) A(Q)
        }
        run(A) {
            let Q = nN1(this);
            try {
                A(this)
            } finally {
                nN1(Q)
            }
        }
        getIntegration(A) {
            let Q = this.getClient();
            if (!Q) return null;
            try {
                return Q.getIntegration(A)
            } catch (B) {
                return lN1.DEBUG_BUILD && VC.logger.warn(`Cannot retrieve integration ${A.id} from the current Hub`), null
            }
        }
        startTransaction(A, Q) {
            let B = this._callExtensionMethod("startTransaction", A, Q);
            if (lN1.DEBUG_BUILD && !B)
                if (!this.getClient()) VC.logger.warn("Tracing extension 'startTransaction' is missing. You should 'init' the SDK before calling 'startTransaction'");
                else VC.logger.warn(`Tracing extension 'startTransaction' has not been added. Call 'addTracingExtensions' before calling 'init':
Sentry.addTracingExtensions();
Sentry.init({...});
`);
            return B
        }
        traceHeaders() {
            return this._callExtensionMethod("traceHeaders")
        }
        captureSession(A = !1) {
            if (A) return this.endSession();
            this._sendSessionUpdate()
        }
        endSession() {
            let Q = this.getStackTop().scope,
                B = Q.getSession();
            if (B) iN1.closeSession(B);
            this._sendSessionUpdate(), Q.setSession()
        }
        startSession(A) {
            let {
                scope: Q,
                client: B
            } = this.getStackTop(), {
                release: G,
                environment: Z = cI4.DEFAULT_ENVIRONMENT
            } = B && B.getOptions() || {}, {
                userAgent: Y
            } = VC.GLOBAL_OBJ.navigator || {}, J = iN1.makeSession({
                release: G,
                environment: Z,
                user: Q.getUser(),
                ...Y && {
                    userAgent: Y
                },
                ...A
            }), X = Q.getSession && Q.getSession();
            if (X && X.status === "ok") iN1.updateSession(X, {
                status: "exited"
            });
            return this.endSession(), Q.setSession(J), J
        }
        shouldSendDefaultPii() {
            let A = this.getClient(),
                Q = A && A.getOptions();
            return Boolean(Q && Q.sendDefaultPii)
        }
        _sendSessionUpdate() {
            let {
                scope: A,
                client: Q
            } = this.getStackTop(), B = A.getSession();
            if (B && Q && Q.captureSession) Q.captureSession(B)
        }
        _callExtensionMethod(A, ...Q) {
            let G = je().__SENTRY__;
            if (G && G.extensions && typeof G.extensions[A] === "function") return G.extensions[A].apply(this, Q);
            lN1.DEBUG_BUILD && VC.logger.warn(`Extension method ${A} couldn't be found, doing nothing.`)
        }
    }

    function je() {
        return VC.GLOBAL_OBJ.__SENTRY__ = VC.GLOBAL_OBJ.__SENTRY__ || {
            extensions: {},
            hub: void 0
        }, VC.GLOBAL_OBJ
    }

    function nN1(A) {
        let Q = je(),
            B = FCA(Q);
        return SdA(Q, A), B
    }

    function v6Q() {
        let A = je();
        if (A.__SENTRY__ && A.__SENTRY__.acs) {
            let Q = A.__SENTRY__.acs.getCurrentHub();
            if (Q) return Q
        }
        return k6Q(A)
    }

    function nI4() {
        return v6Q().getIsolationScope()
    }

    function k6Q(A = je()) {
        if (!b6Q(A) || FCA(A).isOlderThan(PdA)) SdA(A, new ECA);
        return FCA(A)
    }

    function aI4(A, Q = k6Q()) {
        if (!b6Q(A) || FCA(A).isOlderThan(PdA)) {
            let B = Q.getClient(),
                G = Q.getScope(),
                Z = Q.getIsolationScope();
            SdA(A, new ECA(B, G.clone(), Z.clone()))
        }
    }

    function oI4(A) {
        let Q = je();
        Q.__SENTRY__ = Q.__SENTRY__ || {}, Q.__SENTRY__.acs = A
    }

    function rI4(A, Q = {}) {
        let B = je();
        if (B.__SENTRY__ && B.__SENTRY__.acs) return B.__SENTRY__.acs.runWithAsyncContext(A, Q);
        return A()
    }

    function b6Q(A) {
        return !!(A && A.__SENTRY__ && A.__SENTRY__.hub)
    }

    function FCA(A) {
        return VC.getGlobalSingleton("hub", () => new ECA, A)
    }

    function SdA(A, Q) {
        if (!A) return !1;
        let B = A.__SENTRY__ = A.__SENTRY__ || {};
        return B.hub = Q, !0
    }
    f6Q.API_VERSION = PdA;
    f6Q.Hub = ECA;
    f6Q.ensureHubOnCarrier = aI4;
    f6Q.getCurrentHub = v6Q;
    f6Q.getHubFromCarrier = FCA;
    f6Q.getIsolationScope = nI4;
    f6Q.getMainCarrier = je;
    f6Q.makeMain = nN1;
    f6Q.runWithAsyncContext = rI4;
    f6Q.setAsyncContextStrategy = oI4;
    f6Q.setHubOnCarrier = SdA
});

var vO = U((N6Q) => {
    Object.defineProperty(N6Q, "__esModule", {
        value: !0
    });
    var Yh = CQ(),
        UX4 = C5A(),
        _dA = XK(),
        tI = cx(),
        mN1 = $5A(),
        wX4 = OdA();

    function qX4(A, Q) {
        return tI.getCurrentHub().captureException(A, wX4.parseEventHintOrCaptureContext(Q))
    }

    function NX4(A, Q) {
        let B = typeof Q === "string" ? Q : void 0,
            G = typeof Q !== "string" ? {
                captureContext: Q
            } : void 0;
        return tI.getCurrentHub().captureMessage(A, B, G)
    }

    function LX4(A, Q) {
        return tI.getCurrentHub().captureEvent(A, Q)
    }

    function OX4(A) {
        tI.getCurrentHub().configureScope(A)
    }

    function MX4(A, Q) {
        tI.getCurrentHub().addBreadcrumb(A, Q)
    }

    function RX4(A, Q) {
        tI.getCurrentHub().setContext(A, Q)
    }

    function _X4(A) {
        tI.getCurrentHub().setExtras(A)
    }

    function jX4(A, Q) {
        tI.getCurrentHub().setExtra(A, Q)
    }

    function TX4(A) {
        tI.getCurrentHub().setTags(A)
    }

    function PX4(A, Q) {
        tI.getCurrentHub().setTag(A, Q)
    }

    function SX4(A) {
        tI.getCurrentHub().setUser(A)
    }

    function w6Q(...A) {
        let Q = tI.getCurrentHub();
        if (A.length === 2) {
            let [B, G] = A;
            if (!B) return Q.withScope(G);
            return Q.withScope(() => {
                return Q.getStackTop().scope = B, G(B)
            })
        }
        return Q.withScope(A[0])
    }

    function xX4(A) {
        return tI.runWithAsyncContext(() => {
            return A(tI.getIsolationScope())
        })
    }

    function yX4(A, Q) {
        return w6Q((B) => {
            return B.setSpan(A), Q(B)
        })
    }

    function vX4(A, Q) {
        return tI.getCurrentHub().startTransaction({
            ...A
        }, Q)
    }

    function dN1(A, Q) {
        let B = HCA(),
            G = Re();
        if (!G) _dA.DEBUG_BUILD && Yh.logger.warn("Cannot capture check-in. No client defined.");
        else if (!G.captureCheckIn) _dA.DEBUG_BUILD && Yh.logger.warn("Cannot capture check-in. Client does not support sending check-ins.");
        else return G.captureCheckIn(A, Q, B);
        return Yh.uuid4()
    }

    function kX4(A, Q, B) {
        let G = dN1({
                monitorSlug: A,
                status: "in_progress"
            }, B),
            Z = Yh.timestampInSeconds();

        function Y(X) {
            dN1({
                monitorSlug: A,
                status: X,
                checkInId: G,
                duration: Yh.timestampInSeconds() - Z
            })
        }
        let J;
        try {
            J = Q()
        } catch (X) {
            throw Y("error"), X
        }
        if (Yh.isThenable(J)) Promise.resolve(J).then(() => {
            Y("ok")
        }, () => {
            Y("error")
        });
        else Y("ok");
        return J
    }
    async function bX4(A) {
        let Q = Re();
        if (Q) return Q.flush(A);
        return _dA.DEBUG_BUILD && Yh.logger.warn("Cannot flush events. No client defined."), Promise.resolve(!1)
    }
    async function fX4(A) {
        let Q = Re();
        if (Q) return Q.close(A);
        return _dA.DEBUG_BUILD && Yh.logger.warn("Cannot flush events and disable SDK. No client defined."), Promise.resolve(!1)
    }

    function hX4() {
        return tI.getCurrentHub().lastEventId()
    }

    function Re() {
        return tI.getCurrentHub().getClient()
    }

    function gX4() {
        return !!Re()
    }

    function HCA() {
        return tI.getCurrentHub().getScope()
    }

    function uX4(A) {
        let Q = Re(),
            B = tI.getIsolationScope(),
            G = HCA(),
            {
                release: Z,
                environment: Y = UX4.DEFAULT_ENVIRONMENT
            } = Q && Q.getOptions() || {},
            {
                userAgent: J
            } = Yh.GLOBAL_OBJ.navigator || {},
            X = mN1.makeSession({
                release: Z,
                environment: Y,
                user: G.getUser() || B.getUser(),
                ...J && {
                    userAgent: J
                },
                ...A
            }),
            I = B.getSession();
        if (I && I.status === "ok") mN1.updateSession(I, {
            status: "exited"
        });
        return pN1(), B.setSession(X), G.setSession(X), X
    }

    function pN1() {
        let A = tI.getIsolationScope(),
            Q = HCA(),
            B = Q.getSession() || A.getSession();
        if (B) mN1.closeSession(B);
        q6Q(), A.setSession(), Q.setSession()
    }

    function q6Q() {
        let A = tI.getIsolationScope(),
            Q = HCA(),
            B = Re(),
            G = Q.getSession() || A.getSession();
        if (G && B && B.captureSession) B.captureSession(G)
    }

    function mX4(A = !1) {
        if (A) {
            pN1();
            return
        }
        q6Q()
    }
    N6Q.addBreadcrumb = MX4;
    N6Q.captureCheckIn = dN1;
    N6Q.captureEvent = LX4;
    N6Q.captureException = qX4;
    N6Q.captureMessage = NX4;
    N6Q.captureSession = mX4;
    N6Q.close = fX4;
    N6Q.configureScope = OX4;
    N6Q.endSession = pN1;
    N6Q.flush = bX4;
    N6Q.getClient = Re;
    N6Q.getCurrentScope = HCA;
    N6Q.isInitialized = gX4;
    N6Q.lastEventId = hX4;
    N6Q.setContext = RX4;
    N6Q.setExtra = jX4;
    N6Q.setExtras = _X4;
    N6Q.setTag = PX4;
    N6Q.setTags = TX4;
    N6Q.setUser = SX4;
    N6Q.startSession = uX4;
    N6Q.startTransaction = vX4;
    N6Q.withActiveSpan = yX4;
    N6Q.withIsolationScope = xX4;
    N6Q.withMonitor = kX4;
    N6Q.withScope = w6Q
});

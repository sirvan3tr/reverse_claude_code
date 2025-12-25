var bcA = U((KKQ) => {
    Object.defineProperty(KKQ, "__esModule", {
        value: !0
    });
    KKQ.StatsigSession = KKQ.SessionID = void 0;
    var jv4 = A$A(),
        Tv4 = jE(),
        YKQ = $h(),
        JKQ = jcA(),
        XKQ = 1800000,
        IKQ = 14400000,
        kcA = {};
    KKQ.SessionID = {
        get: (A) => {
            return KKQ.StatsigSession.get(A).data.sessionID
        }
    };
    KKQ.StatsigSession = {
        get: (A) => {
            if (kcA[A] == null) kcA[A] = Pv4(A);
            let Q = kcA[A];
            return xv4(Q)
        },
        overrideInitialSessionID: (A, Q) => {
            kcA[Q] = Sv4(A, Q)
        }
    };

    function Pv4(A) {
        let Q = bv4(A),
            B = Date.now();
        if (!Q) Q = {
            sessionID: (0, JKQ.getUUID)(),
            startTime: B,
            lastUpdate: B
        };
        return {
            data: Q,
            sdkKey: A
        }
    }

    function Sv4(A, Q) {
        let B = Date.now();
        return {
            data: {
                sessionID: A,
                startTime: B,
                lastUpdate: B
            },
            sdkKey: Q
        }
    }

    function xv4(A) {
        let Q = Date.now(),
            B = A.data;
        if (yv4(B) || vv4(B)) B.sessionID = (0, JKQ.getUUID)(), B.startTime = Q;
        B.lastUpdate = Q, kv4(B, A.sdkKey), clearTimeout(A.idleTimeoutID), clearTimeout(A.ageTimeoutID);
        let G = Q - B.startTime,
            Z = A.sdkKey;
        return A.idleTimeoutID = ZKQ(Z, XKQ), A.ageTimeoutID = ZKQ(Z, IKQ - G), A
    }

    function ZKQ(A, Q) {
        return setTimeout(() => {
            let B = __STATSIG__ === null || __STATSIG__ === void 0 ? void 0 : __STATSIG__.instance(A);
            if (B) B.$emt({
                name: "session_expired"
            })
        }, Q)
    }

    function yv4({
        lastUpdate: A
    }) {
        return Date.now() - A > XKQ
    }

    function vv4({
        startTime: A
    }) {
        return Date.now() - A > IKQ
    }

    function WKQ(A) {
        return `statsig.session_id.${(0,jv4._getStorageKey)(A)}`
    }

    function kv4(A, Q) {
        let B = WKQ(Q);
        try {
            (0, YKQ._setObjectInStorage)(B, A)
        } catch (G) {
            Tv4.Log.warn("Failed to save SessionID")
        }
    }

    function bv4(A) {
        let Q = WKQ(A);
        return (0, YKQ._getObjectFromStorage)(Q)
    }
});

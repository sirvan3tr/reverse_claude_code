var b5A = U((c7Q) => {
    Object.defineProperty(c7Q, "__esModule", {
        value: !0
    });
    var b7Q = CQ(),
        XU4 = zU(),
        IU4 = $7Q(),
        WU4 = q7Q(),
        KU4 = P7Q(),
        VU4 = y7Q(),
        HU4 = ve(),
        DU4 = k7Q(),
        PCA = {},
        UpA = {},
        f7Q, h7Q, g7Q, u7Q, m7Q;

    function FU4(A, Q = !1) {
        return SCA("cls", A, wU4, f7Q, Q)
    }

    function EU4(A, Q = !1) {
        return SCA("lcp", A, NU4, g7Q, Q)
    }

    function zU4(A) {
        return SCA("ttfb", A, LU4, u7Q)
    }

    function CU4(A) {
        return SCA("fid", A, qU4, h7Q)
    }

    function $U4(A) {
        return SCA("inp", A, OU4, m7Q)
    }

    function UU4(A, Q) {
        if (d7Q(A, Q), !UpA[A]) MU4(A), UpA[A] = !0;
        return p7Q(A, Q)
    }

    function k5A(A, Q) {
        let B = PCA[A];
        if (!B || !B.length) return;
        for (let G of B) try {
            G(Q)
        } catch (Z) {
            XU4.DEBUG_BUILD && b7Q.logger.error(`Error while triggering instrumentation handler.
Type: ${A}
Name: ${b7Q.getFunctionName(G)}
Error:`, Z)
        }
    }

    function wU4() {
        return IU4.onCLS((A) => {
            k5A("cls", {
                metric: A
            }), f7Q = A
        }, {
            reportAllChanges: !0
        })
    }

    function qU4() {
        return WU4.onFID((A) => {
            k5A("fid", {
                metric: A
            }), h7Q = A
        })
    }

    function NU4() {
        return VU4.onLCP((A) => {
            k5A("lcp", {
                metric: A
            }), g7Q = A
        })
    }

    function LU4() {
        return DU4.onTTFB((A) => {
            k5A("ttfb", {
                metric: A
            }), u7Q = A
        })
    }

    function OU4() {
        return KU4.onINP((A) => {
            k5A("inp", {
                metric: A
            }), m7Q = A
        })
    }

    function SCA(A, Q, B, G, Z = !1) {
        d7Q(A, Q);
        let Y;
        if (!UpA[A]) Y = B(), UpA[A] = !0;
        if (G) Q({
            metric: G
        });
        return p7Q(A, Q, Z ? Y : void 0)
    }

    function MU4(A) {
        let Q = {};
        if (A === "event") Q.durationThreshold = 0;
        HU4.observe(A, (B) => {
            k5A(A, {
                entries: B
            })
        }, Q)
    }

    function d7Q(A, Q) {
        PCA[A] = PCA[A] || [], PCA[A].push(Q)
    }

    function p7Q(A, Q, B) {
        return () => {
            if (B) B();
            let G = PCA[A];
            if (!G) return;
            let Z = G.indexOf(Q);
            if (Z !== -1) G.splice(Z, 1)
        }
    }
    c7Q.addClsInstrumentationHandler = FU4;
    c7Q.addFidInstrumentationHandler = CU4;
    c7Q.addInpInstrumentationHandler = $U4;
    c7Q.addLcpInstrumentationHandler = EU4;
    c7Q.addPerformanceInstrumentationHandler = UU4;
    c7Q.addTtfbInstrumentationHandler = zU4
});

var XN1 = U(($9Q) => {
    Object.defineProperty($9Q, "__esModule", {
        value: !0
    });
    var C9Q = xO();
    mx();
    Fj();
    var E84 = LE(),
        z84 = JN1(),
        KdA = Bh(),
        QCA = E84.GLOBAL_OBJ,
        WdA;

    function C84(A) {
        KdA.addHandler("history", A), KdA.maybeInstrument("history", $84)
    }

    function $84() {
        if (!z84.supportsHistory()) return;
        let A = QCA.onpopstate;
        QCA.onpopstate = function(...B) {
            let G = QCA.location.href,
                Z = WdA;
            WdA = G;
            let Y = {
                from: Z,
                to: G
            };
            if (KdA.triggerHandlers("history", Y), A) try {
                return A.apply(this, B)
            } catch (J) {}
        };

        function Q(B) {
            return function(...G) {
                let Z = G.length > 2 ? G[2] : void 0;
                if (Z) {
                    let Y = WdA,
                        J = String(Z);
                    WdA = J;
                    let X = {
                        from: Y,
                        to: J
                    };
                    KdA.triggerHandlers("history", X)
                }
                return B.apply(this, G)
            }
        }
        C9Q.fill(QCA.history, "pushState", Q), C9Q.fill(QCA.history, "replaceState", Q)
    }
    $9Q.addHistoryInstrumentationHandler = C84
});

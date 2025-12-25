var YXQ = U((ZXQ) => {
    Object.defineProperty(ZXQ, "__esModule", {
        value: !0
    });
    var AXQ = G6(),
        NO1 = CQ(),
        qO1 = NO1.GLOBAL_OBJ,
        Bj4 = 7,
        QXQ = "ContextLines",
        Gj4 = (A = {}) => {
            let Q = A.frameContextLines != null ? A.frameContextLines : Bj4;
            return {
                name: QXQ,
                setupOnce() {},
                processEvent(B) {
                    return Yj4(B, Q)
                }
            }
        },
        BXQ = AXQ.defineIntegration(Gj4),
        Zj4 = AXQ.convertIntegrationFnToClass(QXQ, BXQ);

    function Yj4(A, Q) {
        let B = qO1.document,
            G = qO1.location && NO1.stripUrlQueryAndFragment(qO1.location.href);
        if (!B || !G) return A;
        let Z = A.exception && A.exception.values;
        if (!Z || !Z.length) return A;
        let Y = B.documentElement.innerHTML;
        if (!Y) return A;
        let J = ["<!DOCTYPE html>", "<html>", ...Y.split(`
`), "</html>"];
        return Z.forEach((X) => {
            let I = X.stacktrace;
            if (I && I.frames) I.frames = I.frames.map((W) => GXQ(W, J, G, Q))
        }), A
    }

    function GXQ(A, Q, B, G) {
        if (A.filename !== B || !A.lineno || !Q.length) return A;
        return NO1.addContextToFrame(Q, A, G), A
    }
    ZXQ.ContextLines = Zj4;
    ZXQ.applySourceContextToFrame = GXQ;
    ZXQ.contextLinesIntegration = BXQ
});

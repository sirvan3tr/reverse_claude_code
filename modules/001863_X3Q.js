var X3Q = U((J3Q) => {
    Object.defineProperty(J3Q, "__esModule", {
        value: !0
    });
    var Y3Q = CQ();

    function JD4(A, Q) {
        let B = {
            sent_at: new Date().toISOString()
        };
        if (Q) B.dsn = Y3Q.dsnToString(Q);
        let G = A.map(XD4);
        return Y3Q.createEnvelope(B, G)
    }

    function XD4(A) {
        return [{
            type: "span"
        }, A]
    }
    J3Q.createSpanEnvelope = JD4
});

var EQB = U((DQB) => {
    Object.defineProperty(DQB, "__esModule", {
        value: !0
    });
    DQB.isAttributeValue = DQB.isAttributeKey = DQB.sanitizeAttributes = void 0;
    var WQB = y9();

    function dy8(A) {
        let Q = {};
        if (typeof A !== "object" || A == null) return Q;
        for (let B in A) {
            if (!Object.prototype.hasOwnProperty.call(A, B)) continue;
            if (!KQB(B)) {
                WQB.diag.warn(`Invalid attribute key: ${B}`);
                continue
            }
            let G = A[B];
            if (!VQB(G)) {
                WQB.diag.warn(`Invalid attribute value set for key: ${B}`);
                continue
            }
            if (Array.isArray(G)) Q[B] = G.slice();
            else Q[B] = G
        }
        return Q
    }
    DQB.sanitizeAttributes = dy8;

    function KQB(A) {
        return typeof A === "string" && A !== ""
    }
    DQB.isAttributeKey = KQB;

    function VQB(A) {
        if (A == null) return !0;
        if (Array.isArray(A)) return py8(A);
        return HQB(typeof A)
    }
    DQB.isAttributeValue = VQB;

    function py8(A) {
        let Q;
        for (let B of A) {
            if (B == null) continue;
            let G = typeof B;
            if (G === Q) continue;
            if (!Q) {
                if (HQB(G)) {
                    Q = G;
                    continue
                }
                return !1
            }
            return !1
        }
        return !0
    }

    function HQB(A) {
        switch (A) {
            case "number":
            case "boolean":
            case "string":
                return !0
        }
        return !1
    }
});

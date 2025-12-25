var fP = U((EJ2) => {
    Object.defineProperty(EJ2, "__esModule", {
        value: !0
    });
    EJ2.equalsCaseInsensitive = EJ2.binarySearchUB = EJ2.setEquals = EJ2.FlatMap = EJ2.isPromiseAllSettledRejectionResult = EJ2.PromiseAllSettled = EJ2.callWithTimeout = EJ2.TimeoutError = EJ2.instrumentationScopeId = EJ2.hashAttributes = EJ2.isNotNullish = void 0;

    function lI5(A) {
        return A !== void 0 && A !== null
    }
    EJ2.isNotNullish = lI5;

    function iI5(A) {
        let Q = Object.keys(A);
        if (Q.length === 0) return "";
        return Q = Q.sort(), JSON.stringify(Q.map((B) => [B, A[B]]))
    }
    EJ2.hashAttributes = iI5;

    function nI5(A) {
        return `${A.name}:${A.version??""}:${A.schemaUrl??""}`
    }
    EJ2.instrumentationScopeId = nI5;
    class HG1 extends Error {
        constructor(A) {
            super(A);
            Object.setPrototypeOf(this, HG1.prototype)
        }
    }
    EJ2.TimeoutError = HG1;

    function aI5(A, Q) {
        let B, G = new Promise(function(Y, J) {
            B = setTimeout(function() {
                J(new HG1("Operation timed out."))
            }, Q)
        });
        return Promise.race([A, G]).then((Z) => {
            return clearTimeout(B), Z
        }, (Z) => {
            throw clearTimeout(B), Z
        })
    }
    EJ2.callWithTimeout = aI5;
    async function oI5(A) {
        return Promise.all(A.map(async (Q) => {
            try {
                return {
                    status: "fulfilled",
                    value: await Q
                }
            } catch (B) {
                return {
                    status: "rejected",
                    reason: B
                }
            }
        }))
    }
    EJ2.PromiseAllSettled = oI5;

    function rI5(A) {
        return A.status === "rejected"
    }
    EJ2.isPromiseAllSettledRejectionResult = rI5;

    function sI5(A, Q) {
        let B = [];
        return A.forEach((G) => {
            B.push(...Q(G))
        }), B
    }
    EJ2.FlatMap = sI5;

    function tI5(A, Q) {
        if (A.size !== Q.size) return !1;
        for (let B of A)
            if (!Q.has(B)) return !1;
        return !0
    }
    EJ2.setEquals = tI5;

    function eI5(A, Q) {
        let B = 0,
            G = A.length - 1,
            Z = A.length;
        while (G >= B) {
            let Y = B + Math.trunc((G - B) / 2);
            if (A[Y] < Q) B = Y + 1;
            else Z = Y, G = Y - 1
        }
        return Z
    }
    EJ2.binarySearchUB = eI5;

    function AW5(A, Q) {
        return A.toLowerCase() === Q.toLowerCase()
    }
    EJ2.equalsCaseInsensitive = AW5
});

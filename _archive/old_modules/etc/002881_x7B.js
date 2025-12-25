var x7B = U((P7B) => {
    Object.defineProperty(P7B, "__esModule", {
        value: !0
    });
    P7B.isUrlIgnored = P7B.urlMatches = void 0;

    function T7B(A, Q) {
        if (typeof Q === "string") return A === Q;
        else return !!A.match(Q)
    }
    P7B.urlMatches = T7B;

    function qi8(A, Q) {
        if (!Q) return !1;
        for (let B of Q)
            if (T7B(A, B)) return !0;
        return !1
    }
    P7B.isUrlIgnored = qi8
});

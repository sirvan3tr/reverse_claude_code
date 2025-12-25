var K3Q = U((W3Q) => {
    Object.defineProperty(W3Q, "__esModule", {
        value: !0
    });

    function WD4(A, Q) {
        let B = Q && HD4(Q) ? Q.getClient() : Q,
            G = B && B.getDsn(),
            Z = B && B.getOptions().tunnel;
        return VD4(A, G) || KD4(A, Z)
    }

    function KD4(A, Q) {
        if (!Q) return !1;
        return I3Q(A) === I3Q(Q)
    }

    function VD4(A, Q) {
        return Q ? A.includes(Q.host) : !1
    }

    function I3Q(A) {
        return A[A.length - 1] === "/" ? A.slice(0, -1) : A
    }

    function HD4(A) {
        return A.getClient !== void 0
    }
    W3Q.isSentryRequestUrl = WD4
});

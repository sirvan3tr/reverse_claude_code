var zcA = U((bIQ) => {
    Object.defineProperty(bIQ, "__esModule", {
        value: !0
    });
    bIQ._isTypeMatch = bIQ._typeOf = void 0;

    function ox4(A) {
        return Array.isArray(A) ? "array" : typeof A
    }
    bIQ._typeOf = ox4;

    function rx4(A, Q) {
        let B = (G) => Array.isArray(G) ? "array" : typeof G;
        return B(A) === B(Q)
    }
    bIQ._isTypeMatch = rx4
});

var RH2 = U((OH2) => {
    Object.defineProperty(OH2, "__esModule", {
        value: !0
    });
    OH2.validateAndNormalizeHeaders = void 0;
    var sD5 = y9();

    function tD5(A) {
        let Q = {};
        return Object.entries(A ?? {}).forEach(([B, G]) => {
            if (typeof G < "u") Q[B] = String(G);
            else sD5.diag.warn(`Header "${B}" has invalid value (${G}) and will be ignored`)
        }), Q
    }
    OH2.validateAndNormalizeHeaders = tD5
});

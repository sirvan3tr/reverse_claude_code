var re = U((iIQ) => {
    Object.defineProperty(iIQ, "__esModule", {
        value: !0
    });
    iIQ._getCurrentPageUrlSafe = iIQ._addDocumentEventListenerSafe = iIQ._addWindowEventListenerSafe = iIQ._isServerEnv = iIQ._getDocumentSafe = iIQ._getWindowSafe = void 0;
    var Jy4 = () => {
        return typeof window < "u" ? window : null
    };
    iIQ._getWindowSafe = Jy4;
    var Xy4 = () => {
        var A;
        let Q = iIQ._getWindowSafe();
        return (A = Q === null || Q === void 0 ? void 0 : Q.document) !== null && A !== void 0 ? A : null
    };
    iIQ._getDocumentSafe = Xy4;
    var Iy4 = () => {
        if (iIQ._getDocumentSafe() !== null) return !1;
        let A = typeof process < "u" && process.versions != null && process.versions.node != null;
        return typeof EdgeRuntime === "string" || A
    };
    iIQ._isServerEnv = Iy4;
    var Wy4 = (A, Q) => {
        let B = iIQ._getWindowSafe();
        if (typeof(B === null || B === void 0 ? void 0 : B.addEventListener) === "function") B.addEventListener(A, Q)
    };
    iIQ._addWindowEventListenerSafe = Wy4;
    var Ky4 = (A, Q) => {
        let B = iIQ._getDocumentSafe();
        if (typeof(B === null || B === void 0 ? void 0 : B.addEventListener) === "function") B.addEventListener(A, Q)
    };
    iIQ._addDocumentEventListenerSafe = Ky4;
    var Vy4 = () => {
        var A;
        try {
            return (A = iIQ._getWindowSafe()) === null || A === void 0 ? void 0 : A.location.href.split(/[?#]/)[0]
        } catch (Q) {
            return
        }
    };
    iIQ._getCurrentPageUrlSafe = Vy4
});

var zD2 = U((FD2) => {
    Object.defineProperty(FD2, "__esModule", {
        value: !0
    });
    FD2.convertLegacyHeaders = void 0;
    var rF5 = PSA();

    function sF5(A) {
        if (typeof A.headers === "function") return A.headers;
        return (0, rF5.wrapStaticHeadersInFunction)(A.headers)
    }
    FD2.convertLegacyHeaders = sF5
});

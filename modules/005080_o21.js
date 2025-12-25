function o21(A) {
    var Q, B;
    let G = A;
    if (G === void 0 && ((B = (Q = globalThis.process) === null || Q === void 0 ? void 0 : Q.env) === null || B === void 0 ? void 0 : B.AZURE_REGIONAL_AUTHORITY_NAME) !== void 0) G = process.env.AZURE_REGIONAL_AUTHORITY_NAME;
    if (G === I00.AutoDiscoverRegion) return "AUTO_DISCOVER";
    return G
}

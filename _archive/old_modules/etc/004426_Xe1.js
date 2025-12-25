function Xe1(A, Q) {
    if (!cxB) gxB.push(...h$3());
    let B = A ? uxB(A) : g$3(),
        G = {};
    return {
        name: Je1,
        async sendRequest(Z, Y) {
            var J;
            if (!Z.proxySettings && B && !f$3(Z.url, (J = Q === null || Q === void 0 ? void 0 : Q.customNoProxyList) !== null && J !== void 0 ? J : gxB, (Q === null || Q === void 0 ? void 0 : Q.customNoProxyList) ? void 0 : k$3)) mxB(Z, G, B);
            else if (Z.proxySettings) mxB(Z, G, uxB(Z.proxySettings));
            return Y(Z)
        }
    }
}

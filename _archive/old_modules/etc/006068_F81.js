function F81(A = fetch, Q) {
    if (!Q) return A;
    return async (B, G) => {
        let Z = {
            ...Q,
            ...G,
            headers: (G === null || G === void 0 ? void 0 : G.headers) ? {
                ...QWA(Q.headers),
                ...QWA(G.headers)
            } : Q.headers
        };
        return A(B, Z)
    }
}

function lYB(A, Q, {
    signal: B,
    edges: G
} = {}) {
    let Z = void 0,
        Y = null,
        J = G != null && G.includes("leading"),
        X = G == null || G.includes("trailing"),
        I = () => {
            if (Y !== null) A.apply(Z, Y), Z = void 0, Y = null
        },
        W = () => {
            if (X) I();
            D()
        },
        K = null,
        V = () => {
            if (K != null) clearTimeout(K);
            K = setTimeout(() => {
                K = null, W()
            }, Q)
        },
        H = () => {
            if (K !== null) clearTimeout(K), K = null
        },
        D = () => {
            H(), Z = void 0, Y = null
        },
        F = () => {
            H(), I()
        },
        E = function(...z) {
            if (B?.aborted) return;
            Z = this, Y = z;
            let $ = K == null;
            if (V(), J && $) I()
        };
    return E.schedule = V, E.cancel = D, E.flush = F, B?.addEventListener("abort", D, {
        once: !0
    }), E
}

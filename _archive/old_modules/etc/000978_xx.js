async function xx(A, Q, B) {
    if (!DG()) await wc9();
    return Uc9().catch((G) => {
        t(G instanceof Error ? G : Error(String(G)))
    }), new Promise((G, Z) => {
        let Y = (J, X, I, W) => {
            if (!J) {
                G(X.trim().split(`
`).filter(Boolean));
                return
            }
            if (J.code === 1) {
                G([]);
                return
            }
            if (["ENOENT", "EACCES", "EPERM"].includes(J.code)) {
                Z(J);
                return
            }
            if (!W && $c9(I)) {
                k("rg EAGAIN error detected, retrying with single-threaded mode (-j 1)"), Hp0 = !0, n("tengu_ripgrep_eagain_retry", {}), Wp0(A, Q, B, ($, L, N) => {
                    Y($, L, N, !0)
                }, !0);
                return
            }
            let V = X && X.trim().length > 0,
                H = J.signal === "SIGTERM" || J.code === "ABORT_ERR",
                D = J.code === "ERR_CHILD_PROCESS_STDIO_MAXBUFFER",
                F = J.code === 2,
                E = (H || D || F) && V,
                z = [];
            if (E) {
                if (z = X.trim().split(`
`).filter(Boolean), z.length > 0 && (H || D)) z = z.slice(0, -1)
            }
            if (k(`rg error (signal=${J.signal}, code=${J.code}, stderr: ${I}), ${z.length} results`), J.code !== 2) t(J);
            G(z)
        };
        Wp0(A, Q, B, (J, X, I) => {
            Y(J, X, I, !1)
        })
    })
}

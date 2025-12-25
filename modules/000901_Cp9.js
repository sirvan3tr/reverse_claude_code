var Cp9 = 5000,
    Ud0 = (A, Q = "SIGTERM", B = {}) => {
        let G = A(Q);
        return $p9(A, Q, B, G), G
    },
    $p9 = (A, Q, B, G) => {
        if (!Up9(Q, B, G)) return;
        let Z = qp9(B),
            Y = setTimeout(() => {
                A("SIGKILL")
            }, Z);
        if (Y.unref) Y.unref()
    },
    Up9 = (A, {
        forceKillAfterTimeout: Q
    }, B) => wp9(A) && Q !== !1 && B,
    wp9 = (A) => A === zp9.constants.signals.SIGTERM || typeof A === "string" && A.toUpperCase() === "SIGTERM",
    qp9 = ({
        forceKillAfterTimeout: A = !0
    }) => {
        if (A === !0) return Cp9;
        if (!Number.isFinite(A) || A < 0) throw TypeError(`Expected the \`forceKillAfterTimeout\` option to be a non-negative integer, got \`${A}\` (${typeof A})`);
        return A
    },
    wd0 = (A, Q) => {
        if (A.kill()) Q.isCanceled = !0
    },
    Np9 = (A, Q, B) => {
        A.kill(Q), B(Object.assign(Error("Timed out"), {
            timedOut: !0,
            signal: Q
        }))
    },
    qd0 = (A, {
        timeout: Q,
        killSignal: B = "SIGTERM"
    }, G) => {
        if (Q === 0 || Q === void 0) return G;
        let Z, Y = new Promise((X, I) => {
                Z = setTimeout(() => {
                    Np9(A, B, I)
                }, Q)
            }),
            J = G.finally(() => {
                clearTimeout(Z)
            });
        return Promise.race([Y, J])
    },
    Nd0 = ({
        timeout: A
    }) => {
        if (A !== void 0 && (!Number.isFinite(A) || A < 0)) throw TypeError(`Expected the \`timeout\` option to be a non-negative integer, got \`${A}\` (${typeof A})`)
    },
    Ld0 = async (A, {
        cleanup: Q,
        detached: B
    }, G) => {
        if (!Q || B) return G;
        let Z = QuA(() => {
            A.kill()
        });
        return G.finally(() => {
            Z()
        })
    };

function rsA(A, Q, B, G, Z = !1) {
    let Y = "running",
        J, X = fYB(A.stdout),
        I = fYB(A.stderr);
    if (G) {
        let z = new VNA(1000),
            $ = 0,
            L = (N) => {
                let R = N.toString().split(`
`).filter((P) => P.trim());
                z.addAll(R), $ += R.length;
                let j = z.getRecent(5);
                if (j.length > 0) G(hp1(j, `
`), hp1(z.getRecent(100), `
`), $)
            };
        A.stdout.on("data", L), A.stderr.on("data", L)
    }
    let W = (z) => {
            if (Y = "killed", A.pid) hYB.default(A.pid, "SIGKILL")
        },
        K = null,
        V, H, D = (z) => {
            if (Y === "running") return J = z, Y = "backgrounded", V(), {
                stdoutStream: X.asStream(),
                stderrStream: I.asStream()
            };
            return null
        },
        F = new Promise((z) => {
            let $ = () => W();
            V = () => {
                if (K) clearTimeout(K), K = null;
                Q.removeEventListener("abort", $)
            }, Q.addEventListener("abort", $, {
                once: !0
            }), new Promise((L) => {
                let N = W;
                W = (M) => {
                    N(), L(M || kYB)
                }, K = setTimeout(() => {
                    if (Z && H) H(D);
                    else W(bYB)
                }, B), A.on("close", (M, R) => {
                    L(M !== null && M !== void 0 ? M : R === "SIGTERM" ? 144 : 1)
                }), A.on("error", () => L(1))
            }).then((L) => {
                if (V(), Y === "running" || Y === "backgrounded") Y = "completed";
                let N = {
                    code: L,
                    stdout: X.get(),
                    stderr: I.get(),
                    interrupted: L === kYB,
                    backgroundTaskId: J
                };
                if (L === bYB) N.stderr = [`Command timed out after ${SH(B)}`, N.stderr].filter(Boolean).join(" ");
                z(N)
            })
        }),
        E = {
            get status() {
                return Y
            },
            background: D,
            kill: () => W(),
            result: F
        };
    if (Z) E.onTimeout = (z) => {
        H = z
    };
    return E
}


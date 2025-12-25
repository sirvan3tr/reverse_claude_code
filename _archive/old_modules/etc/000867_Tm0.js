var Tm0 = U((WR7, jm0) => {
    var O3A = process.platform === "win32" || process.env.OSTYPE === "cygwin" || process.env.OSTYPE === "msys",
        Lm0 = LA("path"),
        Nd9 = O3A ? ";" : ":",
        Om0 = Nm0(),
        Mm0 = (A) => Object.assign(Error(`not found: ${A}`), {
            code: "ENOENT"
        }),
        Rm0 = (A, Q) => {
            let B = Q.colon || Nd9,
                G = A.match(/\//) || O3A && A.match(/\\/) ? [""] : [...O3A ? [process.cwd()] : [], ...(Q.path || process.env.PATH || "").split(B)],
                Z = O3A ? Q.pathExt || process.env.PATHEXT || ".EXE;.CMD;.BAT;.COM" : "",
                Y = O3A ? Z.split(B) : [""];
            if (O3A) {
                if (A.indexOf(".") !== -1 && Y[0] !== "") Y.unshift("")
            }
            return {
                pathEnv: G,
                pathExt: Y,
                pathExtExe: Z
            }
        },
        _m0 = (A, Q, B) => {
            if (typeof Q === "function") B = Q, Q = {};
            if (!Q) Q = {};
            let {
                pathEnv: G,
                pathExt: Z,
                pathExtExe: Y
            } = Rm0(A, Q), J = [], X = (W) => new Promise((K, V) => {
                if (W === G.length) return Q.all && J.length ? K(J) : V(Mm0(A));
                let H = G[W],
                    D = /^".*"$/.test(H) ? H.slice(1, -1) : H,
                    F = Lm0.join(D, A),
                    E = !D && /^\.[\\\/]/.test(A) ? A.slice(0, 2) + F : F;
                K(I(E, W, 0))
            }), I = (W, K, V) => new Promise((H, D) => {
                if (V === Z.length) return H(X(K + 1));
                let F = Z[V];
                Om0(W + F, {
                    pathExt: Y
                }, (E, z) => {
                    if (!E && z)
                        if (Q.all) J.push(W + F);
                        else return H(W + F);
                    return H(I(W, K, V + 1))
                })
            });
            return B ? X(0).then((W) => B(null, W), B) : X(0)
        },
        Ld9 = (A, Q) => {
            Q = Q || {};
            let {
                pathEnv: B,
                pathExt: G,
                pathExtExe: Z
            } = Rm0(A, Q), Y = [];
            for (let J = 0; J < B.length; J++) {
                let X = B[J],
                    I = /^".*"$/.test(X) ? X.slice(1, -1) : X,
                    W = Lm0.join(I, A),
                    K = !I && /^\.[\\\/]/.test(A) ? A.slice(0, 2) + W : W;
                for (let V = 0; V < G.length; V++) {
                    let H = K + G[V];
                    try {
                        if (Om0.sync(H, {
                                pathExt: Z
                            }))
                            if (Q.all) Y.push(H);
                            else return H
                    } catch (D) {}
                }
            }
            if (Q.all && Y.length) return Y;
            if (Q.nothrow) return null;
            throw Mm0(A)
        };
    jm0.exports = _m0;
    _m0.sync = Ld9
});

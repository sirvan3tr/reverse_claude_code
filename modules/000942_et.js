function et(A, Q, B) {
    let G = Yp0(A, Q, B),
        Z = x$1(A, Q),
        Y = y$1(A, Q);
    k$1(Y, G.options), Nd0(G.options);
    let J;
    try {
        J = b$1.spawn(G.file, G.args, G.options)
    } catch (D) {
        let F = new b$1.ChildProcess,
            E = Promise.reject(eEA({
                error: D,
                stdout: "",
                stderr: "",
                all: "",
                command: Z,
                escapedCommand: Y,
                parsed: G,
                timedOut: !1,
                isCanceled: !1,
                killed: !1
            }));
        return S$1(F, E), F
    }
    let X = od0(J),
        I = qd0(J, G.options, X),
        W = Ld0(J, G.options, I),
        K = {
            isCanceled: !1
        };
    J.kill = Ud0.bind(null, J.kill.bind(J)), J.cancel = wd0.bind(null, J, K);
    let H = Gd0(async () => {
        let [{
            error: D,
            exitCode: F,
            signal: E,
            timedOut: z
        }, $, L, N] = await nd0(J, G.options, W), M = BzA(G.options, $), R = BzA(G.options, L), j = BzA(G.options, N);
        if (D || F !== 0 || E !== null) {
            let P = eEA({
                error: D,
                exitCode: F,
                signal: E,
                stdout: M,
                stderr: R,
                all: j,
                command: Z,
                escapedCommand: Y,
                parsed: G,
                timedOut: z,
                isCanceled: K.isCanceled || (G.options.signal ? G.options.signal.aborted : !1),
                killed: J.killed
            });
            if (!G.options.reject) return P;
            throw P
        }
        return {
            command: Z,
            escapedCommand: Y,
            exitCode: 0,
            stdout: M,
            stderr: R,
            all: j,
            failed: !1,
            timedOut: !1,
            isCanceled: !1,
            killed: !1
        }
    });
    return ld0(J, G.options), J.all = id0(J, G.options), Md0(J), S$1(J, H), J
}


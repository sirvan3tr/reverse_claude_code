function R3A(A, Q, B) {
    let G = Yp0(A, Q, B),
        Z = x$1(A, Q),
        Y = y$1(A, Q);
    k$1(Y, G.options);
    let J = cd0(G.options),
        X;
    try {
        X = b$1.spawnSync(G.file, G.args, {
            ...G.options,
            input: J
        })
    } catch (K) {
        throw eEA({
            error: K,
            stdout: "",
            stderr: "",
            all: "",
            command: Z,
            escapedCommand: Y,
            parsed: G,
            timedOut: !1,
            isCanceled: !1,
            killed: !1
        })
    }
    let I = BzA(G.options, X.stdout, X.error),
        W = BzA(G.options, X.stderr, X.error);
    if (X.error || X.status !== 0 || X.signal !== null) {
        let K = eEA({
            stdout: I,
            stderr: W,
            error: X.error,
            signal: X.signal,
            exitCode: X.status,
            command: Z,
            escapedCommand: Y,
            parsed: G,
            timedOut: X.error && X.error.code === "ETIMEDOUT",
            isCanceled: !1,
            killed: X.signal !== null
        });
        if (!G.options.reject) return K;
        throw K
    }
    return {
        command: Z,
        escapedCommand: Y,
        exitCode: 0,
        stdout: I,
        stderr: W,
        failed: !1,
        timedOut: !1,
        isCanceled: !1,
        killed: !1
    }
}


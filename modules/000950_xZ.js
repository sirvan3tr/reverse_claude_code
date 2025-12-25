function xZ(A, Q, B = 10 * g$1 * h$1) {
    let G;
    if (Q === void 0) G = {};
    else if (Q instanceof AbortSignal) G = {
        abortSignal: Q,
        timeout: B
    };
    else G = Q;
    let {
        abortSignal: Z,
        timeout: Y = 10 * g$1 * h$1,
        input: J,
        stdio: X = ["ignore", "pipe", "pipe"]
    } = G;
    Z?.throwIfAborted();
    let I = performance.now();
    try {
        let W = R3A(A, {
                env: process.env,
                maxBuffer: 1e6,
                timeout: Y,
                cwd: t1(),
                stdio: X,
                shell: !0,
                reject: !1,
                input: J
            }),
            K = performance.now() - I;
        if (K > Xp0) k(`[SLOW OPERATION DETECTED] execSyncWithDefaults_DEPRECATED (${K.toFixed(1)}ms): ${A.slice(0,100)}`);
        if (!W.stdout) return null;
        return W.stdout.trim() || null
    } catch {
        let W = performance.now() - I;
        if (W > Xp0) k(`[SLOW OPERATION DETECTED] execSyncWithDefaults_DEPRECATED (${W.toFixed(1)}ms): ${A.slice(0,100)}`);
        return null
    }
}

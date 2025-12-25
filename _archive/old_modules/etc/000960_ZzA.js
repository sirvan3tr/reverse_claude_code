async function ZzA(A, Q = {}) {
    let {
        abortSignal: B,
        timeout: G = 10 * g$1 * h$1
    } = Q;
    B?.throwIfAborted();
    try {
        let Z = await et(A, {
            env: process.env,
            maxBuffer: 1e6,
            signal: B,
            timeout: G,
            cwd: t1(),
            shell: !0,
            reject: !1
        });
        if (!Z.stdout) return null;
        return Z.stdout.trim() || null
    } catch {
        return null
    }
}

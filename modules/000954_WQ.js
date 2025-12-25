function WQ(A, Q, B = {
    timeout: 10 * m$1 * u$1,
    preserveOutputOnError: !0,
    useCwd: !0
}) {
    return g6(A, Q, {
        abortSignal: B.abortSignal,
        timeout: B.timeout,
        preserveOutputOnError: B.preserveOutputOnError,
        cwd: B.useCwd ? t1() : void 0,
        env: B.env,
        stdin: B.stdin
    })
}


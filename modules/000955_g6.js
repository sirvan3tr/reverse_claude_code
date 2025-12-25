function g6(A, Q, {
    abortSignal: B,
    timeout: G = 10 * m$1 * u$1,
    preserveOutputOnError: Z = !0,
    cwd: Y,
    env: J,
    maxBuffer: X,
    shell: I,
    stdin: W
} = {
    timeout: 10 * m$1 * u$1,
    preserveOutputOnError: !0,
    maxBuffer: 1e6
}) {
    return new Promise((K) => {
        et(A, Q, {
            maxBuffer: X,
            signal: B,
            timeout: G,
            cwd: Y,
            env: J,
            shell: I,
            stdin: W,
            reject: !1
        }).then((V) => {
            if (V.failed)
                if (Z) {
                    let H = V.exitCode ?? 1;
                    K({
                        stdout: V.stdout || "",
                        stderr: V.stderr || "",
                        code: H,
                        error: typeof V.signal === "string" ? V.signal : String(H)
                    })
                } else K({
                    stdout: "",
                    stderr: "",
                    code: V.exitCode ?? 1
                });
            else K({
                stdout: V.stdout,
                stderr: V.stderr,
                code: 0
            })
        }).catch((V) => {
            t(V), K({
                stdout: "",
                stderr: "",
                code: 1
            })
        })
    })
}

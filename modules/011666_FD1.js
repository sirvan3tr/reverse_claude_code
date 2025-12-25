async function FD1(A, Q, B, G, Z, Y) {
    let J = nQ(),
        X = process.env.CLAUDE_CODE_SHELL_PREFIX ? ssA(process.env.CLAUDE_CODE_SHELL_PREFIX, A.command) : A.command,
        I = A.timeout ? A.timeout * 1000 : 60000,
        W = {
            ...process.env,
            CLAUDE_PROJECT_DIR: J
        };
    if (Q === "SessionStart" && Y !== void 0) W.CLAUDE_ENV_FILE = tsA(Y);
    let K = NJ7(X, [], {
            env: W,
            cwd: t1(),
            shell: !0
        }),
        V = rsA(K, Z, I),
        H = "",
        D = "";
    K.stdout.setEncoding("utf8"), K.stderr.setEncoding("utf8");
    let F = !1,
        E = null,
        z = new Promise((M) => {
            E = M
        });
    K.stdout.on("data", (M) => {
        if (H += M, !F && H.trim().includes("}")) {
            F = !0, k(`Hooks: Checking initial response for async: ${H.trim()}`);
            try {
                let R = JSON.parse(H.trim());
                if (k(`Hooks: Parsed initial response: ${JSON.stringify(R)}`), OFA(R)) {
                    let j = `async_hook_${K.pid}`;
                    k(`Hooks: Detected async hook, backgrounding process ${j}`);
                    let P = V.background(j);
                    if (P) Tj2({
                        processId: j,
                        asyncResponse: R,
                        hookEvent: Q,
                        hookName: B,
                        command: A.command,
                        shellCommand: V
                    }), P.stdoutStream.on("data", (b) => {
                        Pj2(j, b.toString())
                    }), P.stderrStream.on("data", (b) => {
                        Sj2(j, b.toString())
                    }), E?.({
                        stdout: H,
                        stderr: D,
                        status: 0
                    })
                } else k("Hooks: Initial response is not async, continuing normal processing")
            } catch (R) {
                k(`Hooks: Failed to parse initial response as JSON: ${R}`)
            }
        }
    }), K.stderr.on("data", (M) => {
        D += M
    });
    let $ = new Promise((M, R) => {
            K.stdin.on("error", R), K.stdin.write(G, "utf8"), K.stdin.end(), M()
        }),
        L = new Promise((M, R) => {
            K.on("error", R)
        }),
        N = new Promise((M) => {
            K.on("close", (R) => {
                M({
                    stdout: H,
                    stderr: D,
                    status: R ?? 1,
                    aborted: Z.aborted
                })
            })
        });
    try {
        return await Promise.race([$, L]), await Promise.race([z, N, L])
    } catch (M) {
        let R = M;
        if (R.code === "EPIPE") return k("EPIPE error while writing to hook stdin (hook command likely closed early)"), {
            stdout: "",
            stderr: "Hook command closed stdin before hook input was fully written (EPIPE)",
            status: 1
        };
        else if (R.code === "ABORT_ERR") return {
            stdout: "",
            stderr: "Hook cancelled",
            status: 1,
            aborted: !0
        };
        else return {
            stdout: "",
            stderr: `Error occurred while executing hook command: ${M instanceof Error?M.message:String(M)}`,
            status: 1
        }
    }
}


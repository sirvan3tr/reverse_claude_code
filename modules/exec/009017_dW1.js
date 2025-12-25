async function dW1(A, Q, B, G, Z, Y, J, X) {
    let I = B || Qs5,
        {
            binShell: W,
            snapshotFilePath: K
        } = await AkA();
    if (G) W = G, K = void 0;
    let V = Math.floor(Math.random() * 65536).toString(16).padStart(4, "0"),
        H = lc2.tmpdir();
    if (kQ() === "windows") H = hx(H);
    let D = J ? `/tmp/claude/cwd-${V}` : `${H}/claude-${V}-cwd`,
        F = bc2(A),
        E = kc2(A, F);
    if (!J && A.includes("|") && F) E = gc2(A);
    let z = [];
    if (K) {
        if (!ar5(K)) k(`Snapshot file missing, recreating: ${K}`), AkA.cache?.clear?.(), K = (await AkA()).snapshotFilePath;
        if (K) {
            let P = kQ() === "windows" ? hx(K) : K;
            z.push(`source ${t6([P])}`)
        }
    }
    let $ = cYB();
    if ($) z.push($);
    let L = Bs5(W);
    if (L) z.push(L);
    z.push(`eval ${E}`), z.push(`pwd -P >| ${D}`);
    let N = z.join(" && ");
    if (process.env.CLAUDE_CODE_SHELL_PREFIX) N = ssA(process.env.CLAUDE_CODE_SHELL_PREFIX, N);
    let M = f$1();
    if (Q.aborted) return gYB();
    if (J) {
        N = await _B.wrapWithSandbox(N, W, void 0, Q);
        try {
            let P = jA(),
                b = "/tmp/claude";
            if (!P.existsSync("/tmp/claude")) P.mkdirSync("/tmp/claude")
        } catch (P) {
            k(`Failed to create /tmp/claude directory: ${P}`)
        }
    }
    let R = (process.env.CLAUDE_BASH_NO_LOGIN === "true" || process.env.CLAUDE_BASH_NO_LOGIN === "1") && K !== void 0,
        j = ["-c", ...R ? [] : ["-l"], N];
    if (R) k("Spawning shell without login (-l flag skipped)");
    try {
        let P = cc2(),
            b = sr5(W, j, {
                env: {
                    ...process.env,
                    SHELL: W,
                    GIT_EDITOR: "true",
                    CLAUDECODE: "1",
                    ...{},
                    ...J ? {
                        TMPDIR: "/tmp/claude"
                    } : {},
                    ...P ? {
                        TMUX: P
                    } : {}
                },
                cwd: M,
                detached: !0
            }),
            S = rsA(b, Q, I, Z, X);
        return S.result.then(async (u) => {
            if (u && !Y && !u.backgroundTaskId) try {
                kL(nr5(D, {
                    encoding: "utf8"
                }).trim(), M)
            } catch {
                n("tengu_shell_set_cwd", {
                    success: !1
                })
            }
        }), S
    } catch (P) {
        return k(`Shell exec error: ${P instanceof Error?P.message:String(P)}`), {
            status: "killed",
            background: () => null,
            kill: () => {},
            result: Promise.resolve({
                code: 126,
                stdout: "",
                stderr: P instanceof Error ? P.message : String(P),
                interrupted: !1
            })
        }
    }
}


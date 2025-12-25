var O$0 = "\\",
    mc2 = 1e4,
    dc2 = async (A) => {
        let Q = A.includes("zsh") ? "zsh" : A.includes("bash") ? "bash" : "sh";
        return k(`Creating shell snapshot for ${Q} (${A})`), new Promise(async (B) => {
            try {
                let G = R$0(A);
                k(`Looking for shell config file: ${G}`);
                let Z = evA(G);
                if (!Z) k(`Shell config file not found: ${G}, creating snapshot with Claude Code defaults only`);
                let Y = Date.now(),
                    J = Math.random().toString(36).substring(2, 8),
                    X = M$0(vQ(), "shell-snapshots");
                k(`Snapshots directory: ${X}`);
                let I = M$0(X, `snapshot-${Q}-${Y}-${J}.sh`);
                fr5(X, {
                    recursive: !0
                });
                let W = lr5(A, I, Z);
                k(`Creating snapshot at: ${I}`), k(`Shell binary exists: ${evA(A)}`), k(`Execution timeout: ${mc2}ms`), ur5(A, ["-c", "-l", W], {
                    env: {
                        ...process.env.CLAUDE_CODE_DONT_INHERIT_ENV ? {} : process.env,
                        SHELL: A,
                        GIT_EDITOR: "true",
                        CLAUDECODE: "1"
                    },
                    timeout: mc2,
                    maxBuffer: 1048576,
                    encoding: "utf8"
                }, async (K, V, H) => {
                    if (K) {
                        let D = K;
                        if (k(`Shell snapshot creation failed: ${K.message}`), k("Error details:"), k(`  - Error code: ${D?.code}`), k(`  - Error signal: ${D?.signal}`), k(`  - Error killed: ${D?.killed}`), k(`  - Shell path: ${A}`), k(`  - Config file: ${R$0(A)}`), k(`  - Config file exists: ${Z}`), k(`  - Working directory: ${t1()}`), k(`  - Claude home: ${vQ()}`), k(`Full snapshot script:
${W}`), V) k(`stdout output (${V.length} chars):
${V}`);
                        else k("No stdout output captured");
                        if (H) k(`stderr output (${H.length} chars): ${H}`);
                        else k("No stderr output captured");
                        t(Error(`Failed to create shell snapshot: ${K.message}`));
                        let F = D?.signal ? mW1.constants.signals[D.signal] : void 0;
                        n("tengu_shell_snapshot_failed", {
                            stderr_length: H?.length || 0,
                            has_error_code: !!D?.code,
                            error_signal_number: F,
                            error_killed: D?.killed
                        }), B(void 0)
                    } else if (evA(I)) {
                        let D = br5(I).size;
                        k(`Shell snapshot created successfully (${D} bytes)`), B3(async () => {
                            try {
                                if (evA(I)) jA().unlinkSync(I), k(`Cleaned up session snapshot: ${I}`)
                            } catch (F) {
                                k(`Error cleaning up session snapshot: ${F}`)
                            }
                        }), B(I)
                    } else {
                        k(`Shell snapshot file not found after creation: ${I}`), k(`Checking if parent directory still exists: ${X}`);
                        let D = evA(X);
                        if (k(`Parent directory exists: ${D}`), D) try {
                            let F = jA().readdirSync(X);
                            k(`Directory contains ${F.length} files`)
                        } catch (F) {
                            k(`Could not read directory contents: ${F}`)
                        }
                        n("tengu_shell_unknown_error", {}), B(void 0)
                    }
                })
            } catch (G) {
                if (k(`Unexpected error during snapshot creation: ${G}`), G instanceof Error) k(`Error stack trace: ${G.stack}`);
                t(G instanceof Error ? G : Error(String(G))), n("tengu_shell_snapshot_error", {}), B(void 0)
            }
        })
    };

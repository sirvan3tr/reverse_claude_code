function R65(A, Q, B) {
    return {
        type: "callback",
        timeout: B,
        callback: async (G, Z, Y, J) => {
            let X = A.replace(/\$\{CLAUDE_PLUGIN_ROOT\}/g, Q),
                I = {
                    ...process.env,
                    CLAUDE_PLUGIN_ROOT: Q,
                    CLAUDE_PROJECT_DIR: nQ()
                };
            if (G.hook_event_name === "SessionStart" && J !== void 0) I.CLAUDE_ENV_FILE = tsA(J);
            let W = JSON.stringify(G),
                K = M65(X, [], {
                    env: I,
                    shell: !0,
                    signal: Y
                }),
                V = "",
                H = "";
            K.stdout.on("data", (F) => {
                V += F.toString()
            }), K.stderr.on("data", (F) => {
                H += F.toString()
            }), K.stdin.on("error", (F) => {
                k(`Plugin hook stdin error for "${X}": ${F.message}`)
            }), K.stdin.write(W), K.stdin.end();
            let D;
            try {
                D = await new Promise((F, E) => {
                    K.on("close", (z) => {
                        F(z ?? 1)
                    }), K.on("error", E)
                })
            } catch (F) {
                let E = F instanceof Error ? F.message : String(F);
                return t(Error(`Plugin hook "${X}" failed to execute: ${E}`)), k(`Plugin hook spawn error: ${E}`), {
                    suppressOutput: !1,
                    systemMessage: `Plugin hook "${X}" failed to start: ${E}. Check that the command exists and is executable.`
                }
            }
            try {
                let F = V.trim();
                if (F.startsWith("{")) return JSON.parse(F)
            } catch (F) {
                k(`Plugin hook "${X}" produced invalid JSON output: ${F instanceof Error?F.message:String(F)}. Falling back to exit code handling.`)
            }
            if (D === 0) return {
                suppressOutput: !1
            };
            else if (D === 2) {
                let F = H.trim(),
                    E = V.trim();
                return {
                    decision: "block",
                    reason: F ? F : E ? `Hook blocked with message: ${E}` : `Plugin hook "${X}" blocked this action (exit code 2) but provided no reason.`
                }
            } else {
                let F = H.trim(),
                    E = V.trim(),
                    z = [`Plugin hook "${X}" failed with exit code ${D}`];
                if (F) z.push(`stderr: ${F}`);
                if (E) z.push(`stdout: ${E}`);
                let $ = z.join(`
`);
                return t(Error($)), k($), {
                    suppressOutput: !1,
                    systemMessage: F ? `Plugin hook error: ${F}` : E ? `Plugin hook "${X}" exited with code ${D}: ${E}` : `Plugin hook "${X}" exited with code ${D}. See ${dt()}`
                }
            }
        }
    }
}


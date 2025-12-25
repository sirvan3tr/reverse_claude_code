async function NM0({
    getAppState: A,
    hookInput: Q,
    matchQuery: B,
    signal: G,
    timeoutMs: Z = sL
}) {
    let Y = Q.hook_event_name,
        J = B ? `${Y}:${B}` : Y;
    if (zQ().disableAllHooks) return k(`Skipping hooks for ${J} due to 'disableAllHooks' setting`), [];
    if (GK9()) return k(`Skipping ${J} hook execution - workspace trust not accepted`), [];
    let X = A ? await A() : void 0,
        I = qM0(X, Y, Q);
    if (I.length === 0) return [];
    if (G?.aborted) return [];
    n("tengu_run_hook", {
        hookName: J,
        numCommands: I.length
    });
    let W;
    try {
        W = JSON.stringify(Q)
    } catch (V) {
        return t(V instanceof Error ? V : Error(String(V))), []
    }
    let K = I.map(async (V, H) => {
        if (V.type === "callback") {
            let z = V.timeout ? V.timeout * 1000 : Z,
                {
                    signal: $,
                    cleanup: L
                } = tb(AbortSignal.timeout(z), G);
            try {
                let N = MFA(),
                    M = await V.callback(Q, N, $, H);
                if (L?.(), OFA(M)) return k(`${J} [callback] returned async response, returning empty output`), {
                    command: "callback",
                    succeeded: !0,
                    output: ""
                };
                let R = M.systemMessage || "";
                return k(`${J} [callback] completed successfully`), {
                    command: "callback",
                    succeeded: !0,
                    output: R
                }
            } catch (N) {
                L?.();
                let M = N instanceof Error ? N.message : String(N);
                return k(`${J} [callback] failed to run: ${M}`, {
                    level: "error"
                }), {
                    command: "callback",
                    succeeded: !1,
                    output: M
                }
            }
        }
        if (V.type === "prompt") return {
            command: V.prompt,
            succeeded: !1,
            output: "Prompt stop hooks are not yet supported outside REPL"
        };
        if (V.type === "agent") return {
            command: V.prompt([]),
            succeeded: !1,
            output: "Agent stop hooks are not yet supported outside REPL"
        };
        if (V.type === "function") return t(Error(`Function hook reached executeHooksOutsideREPL for ${Y}. Function hooks should only be used in REPL context (Stop hooks).`)), {
            command: "function",
            succeeded: !1,
            output: "Internal error: function hook executed outside REPL context"
        };
        let D = V.timeout ? V.timeout * 1000 : Z,
            {
                signal: F,
                cleanup: E
            } = tb(AbortSignal.timeout(D), G);
        try {
            let z = await FD1(V, Y, J, W, F, H);
            if (E?.(), z.aborted) return k(`${J} [${V.command}] cancelled`), {
                command: V.command,
                succeeded: !1,
                output: "Hook cancelled"
            };
            k(`${J} [${V.command}] completed with status ${z.status}`);
            let {
                json: $,
                validationError: L
            } = ZK9(z.stdout);
            if (L) throw Error(L);
            if ($ && !OFA($)) k(`Parsed JSON output from hook: ${JSON.stringify($)}`);
            let N = z.status === 0 ? z.stdout || "" : z.stderr || "";
            return {
                command: V.command,
                succeeded: z.status === 0,
                output: N
            }
        } catch (z) {
            E?.();
            let $ = z instanceof Error ? z.message : String(z);
            return k(`${J} [${V.command}] failed to run: ${$}`, {
                level: "error"
            }), {
                command: V.command,
                succeeded: !1,
                output: $
            }
        }
    });
    return await Promise.all(K)
}

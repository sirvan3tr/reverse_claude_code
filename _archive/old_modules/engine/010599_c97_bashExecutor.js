async function* c97({
    input: A,
    abortController: Q,
    setAppState: B,
    setToolJSX: G,
    preventCwdChanges: Z
}) {
    let {
        command: Y,
        description: J,
        timeout: X,
        shellExecutable: I,
        run_in_background: W
    } = A, K = X || dDA(), V = "", H = "", D = 0, F = void 0, E = m97(Y), z = await dW1(Y, Q.signal, K, I, (P, b, S) => {
        H = P, V = b, D = S
    }, Z, mHA(A), E), $ = z.result;
    async function L() {
        return (await So.spawn({
            command: Y,
            description: J || Y,
            shellCommand: z
        }, {
            abortController: Q,
            getAppState: async () => {
                throw Error("getAppState not available in runShellCommand context")
            },
            setAppState: B
        })).taskId
    }

    function N(P, b) {
        L().then((S) => {
            if (F = S, n(P, {
                    command_type: U89(Y)
                }), b) b(S)
        })
    }

    function M() {
        N("tengu_bash_command_backgrounded")
    }
    if (z.onTimeout && E) z.onTimeout((P) => {
        N("tengu_bash_command_timeout_backgrounded", P)
    });
    if (W === !0) {
        let P = await L();
        return n("tengu_bash_command_explicitly_backgrounded", {
            command_type: U89(Y)
        }), {
            stdout: "",
            stderr: "",
            code: 0,
            interrupted: !1,
            backgroundTaskId: P
        }
    }
    let R = Date.now(),
        j = R + C89;
    while (!0) {
        let P = Date.now(),
            b = Math.max(0, j - P),
            S = await Promise.race([$, new Promise((s) => setTimeout(() => s(null), b))]);
        if (S !== null) return S;
        if (F) return {
            stdout: "",
            stderr: "",
            code: 0,
            interrupted: !1,
            backgroundTaskId: F
        };
        let u = Date.now() - R,
            g = Math.floor(u / 1000);
        if (F === void 0 && g >= C89 / 1000 && G) G({
            jsx: rq0.createElement(yV1, {
                onBackground: M
            }),
            shouldHidePromptInput: !1,
            shouldContinueAnimation: !0,
            showSpinner: !0
        });
        yield {
            type: "progress",
            fullOutput: V,
            output: H,
            elapsedTimeSeconds: g,
            totalLines: D
        }, j = Date.now() + y97
    }
}

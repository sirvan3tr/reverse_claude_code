async function MJ7({
    hook: A,
    messages: Q,
    hookName: B,
    toolUseID: G,
    hookEvent: Z,
    timeoutMs: Y,
    signal: J
}) {
    let X = A.timeout ?? Y,
        {
            signal: I,
            cleanup: W
        } = tb(AbortSignal.timeout(X), J);
    try {
        if (I.aborted) return W(), {
            outcome: "cancelled",
            hook: A
        };
        let K = await new Promise((V, H) => {
            let D = () => H(Error("Function hook cancelled"));
            I.addEventListener("abort", D), Promise.resolve(A.callback(Q, I)).then((F) => {
                I.removeEventListener("abort", D), V(F)
            }).catch((F) => {
                I.removeEventListener("abort", D), H(F)
            })
        });
        if (W(), K) return {
            outcome: "success",
            hook: A
        };
        return {
            blockingError: {
                blockingError: A.errorMessage,
                command: "function"
            },
            outcome: "blocking",
            hook: A
        }
    } catch (K) {
        if (W(), K instanceof Error && (K.message === "Function hook cancelled" || K.name === "AbortError")) return {
            outcome: "cancelled",
            hook: A
        };
        return t(K instanceof Error ? K : Error(String(K))), {
            message: Q4({
                type: "hook_error_during_execution",
                hookName: B,
                toolUseID: G,
                hookEvent: Z,
                content: K instanceof Error ? K.message : "Function hook execution error"
            }),
            outcome: "non_blocking_error",
            hook: A
        }
    }
}

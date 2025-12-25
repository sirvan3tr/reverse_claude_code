async function ug5(A, Q) {
    let B = kyA(A),
        G = async () => ({
            behavior: "deny",
            message: "No tools needed for suggestion",
            decisionReason: {
                type: "other",
                reason: "suggestion only"
            }
        }), Z = gg5(), Y = await f9A({
            promptMessages: [f0({
                content: Z
            })],
            cacheSafeParams: B,
            maxOutputTokens: 16000,
            canUseTool: G,
            querySource: "prompt_suggestion",
            forkLabel: "prompt_suggestion",
            overrides: {
                abortController: Q
            }
        }), J = Y.messages.find((I) => I.type === "assistant"), X = J?.type === "assistant" ? J.requestId ?? null : null;
    for (let I of Y.messages) {
        if (I.type !== "assistant") continue;
        let W = I.message.content.find((K) => K.type === "text");
        if (W?.type === "text" && W.text.trim()) return {
            suggestion: W.text.trim(),
            generationRequestId: X
        }
    }
    return {
        suggestion: null,
        generationRequestId: X
    }
}


function Ht2({
    inputValue: A,
    isAssistantResponding: Q
}) {
    let [B, G] = LQ(), {
        text: Z,
        promptId: Y,
        shownAt: J,
        acceptedAt: X,
        generationRequestId: I
    } = B.promptSuggestion, W = Q || A.length > 0 ? null : Z, K = Z && J > 0, V = bkA.useCallback(() => {
        G((E) => ({
            ...E,
            promptSuggestion: {
                text: null,
                promptId: null,
                shownAt: 0,
                acceptedAt: 0,
                generationRequestId: null
            }
        }))
    }, [G]), H = bkA.useCallback(() => {
        if (!K) return;
        G((E) => ({
            ...E,
            promptSuggestion: {
                ...E.promptSuggestion,
                acceptedAt: Date.now()
            }
        }))
    }, [K, G]), D = bkA.useCallback(() => {
        if (W && J === 0) G((E) => ({
            ...E,
            promptSuggestion: {
                ...E.promptSuggestion,
                shownAt: Date.now()
            }
        }))
    }, [W, J, G]), F = bkA.useCallback((E) => {
        if (!K) return;
        let z = X > J,
            $ = z || E === Z,
            L = $ ? X || Date.now() : Date.now();
        n("tengu_prompt_suggestion", {
            outcome: $ ? "accepted" : "ignored",
            prompt_id: Y,
            ...I && {
                generationRequestId: I
            },
            ...$ && {
                acceptMethod: z ? "tab" : "enter"
            },
            ...$ && {
                timeToAcceptMs: L - J
            },
            ...!$ && {
                timeToIgnoreMs: L - J
            },
            similarity: Math.round(E.length / (Z?.length || 1) * 100) / 100,
            ...!1
        }), V()
    }, [K, X, J, Z, Y, I, V]);
    return {
        suggestion: W,
        markAccepted: H,
        markShown: D,
        logOutcomeAtSubmission: F
    }
}

async function Wv2(A) {
    if (A.querySource !== "repl_main_thread") return;
    let Q = await A.toolUseContext.getAppState();
    if (!Q.promptSuggestionEnabled) return;
    if (wX1 = pG(bg5, "variant", "suggestion_generator"), Q.pendingWorkerRequest || Q.pendingSandboxRequest) {
        KS("pending_permission");
        return
    }
    if (Q.elicitation.queue.length > 0) {
        KS("elicitation_active");
        return
    }
    if (Q.toolPermissionContext.mode === "plan") {
        KS("plan_mode");
        return
    }
    if (iR.status !== "allowed") {
        KS("rate_limit");
        return
    }
    if (A.messages.filter((Y) => Y.type === "assistant").length < 2) {
        KS("early_conversation");
        return
    }
    if (Pr(A.messages)?.isApiErrorMessage) {
        KS("last_response_error");
        return
    }
    h9A = new AbortController;
    let Z = h9A;
    try {
        let {
            suggestion: Y,
            generationRequestId: J
        } = await ug5(A, Z);
        if (mg5(Y)) return;
        A.toolUseContext.setAppState((X) => ({
            ...X,
            promptSuggestion: {
                text: Y,
                promptId: wX1,
                shownAt: 0,
                acceptedAt: 0,
                generationRequestId: J
            }
        }))
    } catch (Y) {
        if (Y instanceof Error && Y.name === "AbortError") {
            KS("aborted");
            return
        }
        t(Y instanceof Error ? Y : Error("Prompt suggestion generation failed"))
    } finally {
        if (h9A === Z) h9A = null
    }
}


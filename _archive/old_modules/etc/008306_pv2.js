function pv2({
    filePath: A,
    completionType: Q,
    languageName: B,
    toolUseConfirm: G,
    onDone: Z,
    onReject: Y,
    parseInput: J,
    operationType: X = "write",
    onRejectFeedbackChange: I
}) {
    let [W] = LQ(), K = W.toolPermissionContext, [V, H] = HS.useState(!1), [D, F] = HS.useState(!1), [E, z] = HS.useState(""), [$, L] = HS.useState("yes"), N = $M(TX1, !1), M = HS.useMemo(() => gv2({
        filePath: A,
        toolPermissionContext: K,
        operationType: X,
        onRejectFeedbackChange: I,
        onAcceptFeedbackChange: z,
        yesInputMode: V,
        noInputMode: D,
        acceptFeedbackEnabled: N
    }), [A, K, X, I, V, D, N]), R = HS.useCallback((b, S, u) => {
        let g = {
                messageId: G.assistantMessage.message.id,
                path: A,
                toolUseConfirm: G,
                toolPermissionContext: K,
                onDone: Z,
                onReject: Y,
                completionType: Q,
                languageName: B,
                operationType: X
            },
            s = G.onAllow;
        G.onAllow = (v, d, e) => {
            s(S, d, e)
        };
        let c = mv2[b.type];
        c(g, {
            feedback: u,
            hasFeedback: !!u
        })
    }, [A, Q, B, G, K, Z, Y, X]);
    x1((b, S) => {
        if (jC.check(b, S)) {
            let u = M.find((g) => g.option.type === "accept-session");
            if (u) {
                let g = J(G.input);
                R(u.option, g)
            }
        }
    });
    let j = HS.useCallback((b) => {
            if (!N) return;
            if (b === "yes")
                if (V) H(!1);
                else H(!0), n("tengu_accept_feedback_mode_entered", {});
            else if (b === "no")
                if (D) F(!1);
                else F(!0), n("tengu_reject_feedback_mode_entered", {})
        }, [N, V, D]),
        P = HS.useCallback((b) => {
            L(b)
        }, []);
    return {
        options: M,
        onChange: R,
        acceptFeedback: E,
        focusedOption: $,
        setFocusedOption: P,
        handleInputModeToggle: j,
        acceptFeedbackEnabled: N
    }
}

function VF9(A) {
    let [Q, B] = U6A.useState(!1), [G, Z] = U6A.useState(null), [Y, J] = U6A.useState(null), X = U6A.useCallback(async (W) => {
        B(!0), Z(null), J(W), n("tengu_teleport_resume_session", {
            source: A,
            session_id: W.id
        });
        try {
            let K = await Er(W.id);
            return nhA({
                sessionId: W.id
            }), B(!1), K
        } catch (K) {
            let V = {
                message: K instanceof DV ? K.message : K instanceof Error ? K.message : String(K),
                formattedMessage: K instanceof DV ? K.formattedMessage : void 0,
                isOperationError: K instanceof DV
            };
            return Z(V), B(!1), null
        }
    }, [A]), I = U6A.useCallback(() => {
        Z(null)
    }, []);
    return {
        resumeSession: X,
        isResuming: Q,
        error: G,
        selectedSession: Y,
        clearError: I
    }
}

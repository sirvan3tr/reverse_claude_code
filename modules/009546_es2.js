function es2({
    input: A,
    submitCount: Q
}) {
    let [{
        queuedCommands: B,
        promptSuggestionEnabled: G
    }] = LQ();
    return ts2.useMemo(() => {
        if (A !== "") return;
        if (B.length > 0 && (b1().queuedCommandUpHintCount || 0) < g17) return "Press up to edit queued messages";
        if (Q < 1 && G) return rs2()
    }, [A, B, Q, G])
}

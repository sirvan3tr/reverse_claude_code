function ZV1({
    hideThanksAfterMs: A,
    onOpen: Q,
    onSelect: B
}) {
    let [G, Z] = Es.useState("closed"), Y = Es.useRef(Se2()), J = Es.useCallback(() => {
        Z("thanks"), setTimeout(() => Z("closed"), A)
    }, [A]), X = Es.useCallback(() => {
        if (G !== "closed") return;
        Z("open"), Y.current = Se2(), Q(Y.current)
    }, [G, Q]), I = Es.useCallback((W) => {
        if (W === "dismissed") Z("closed");
        else J();
        B(Y.current, W)
    }, [J, B]);
    return {
        state: G,
        open: X,
        handleSelect: I
    }
}

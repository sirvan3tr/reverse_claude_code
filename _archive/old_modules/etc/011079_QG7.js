function QG7({
    onDone: A
}) {
    let [Q, B] = zq.useState(!1), [G, Z] = zq.useState(null), [Y, J] = zq.useState(null), [X, I] = zq.useState(null);

    function W() {
        B(!0)
    }
    let K = zq.useCallback((H) => {
        Z(H), A(`Error with thinkback: ${H}. Try running /plugin to manually install the think-back plugin.`, {
            display: "system"
        })
    }, [A]);
    zq.useEffect(() => {
        if (Q && !Y && !G) o77().then((H) => {
            if (H) k(`Thinkback skill directory: ${H}`), J(H);
            else K("Could not find thinkback skill directory")
        })
    }, [Q, Y, G, K]), zq.useEffect(() => {
        if (!Y) return;
        let H = cbA(Y, "year_in_review.js"),
            D = lbA(H);
        k(`Checking for ${H}: ${D?"found":"not found"}`), I(D)
    }, [Y]);

    function V(H) {
        A({
            edit: t77,
            fix: e77,
            regenerate: AG7
        } [H], {
            display: "user",
            shouldQuery: !0
        })
    }
    if (G) return I4.createElement(T, {
        flexDirection: "column"
    }, I4.createElement(C, {
        color: "error"
    }, "Error: ", G), I4.createElement(C, {
        dimColor: !0
    }, "Try running /plugin to manually install the think-back plugin."));
    if (!Q) return I4.createElement(r77, {
        onReady: W,
        onError: K
    });
    if (!Y || X === null) return I4.createElement(T, null, I4.createElement(b9, null), I4.createElement(C, null, "Loading thinkback skill…"));
    return I4.createElement(s77, {
        onDone: A,
        onAction: V,
        skillDir: Y
    })
}

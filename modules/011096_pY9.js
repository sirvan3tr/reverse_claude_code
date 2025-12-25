function pY9({
    event: A,
    eventSummary: Q,
    config: B,
    matcher: G,
    onSuccess: Z,
    onCancel: Y
}) {
    let [J, X] = IO0.useState(!1), [I, W] = IO0.useState(null), K = VFA.map(WO0), V = async (H) => {
        X(!0), W(null);
        try {
            await lY9(A, B, G, H), n("tengu_hook_created", {
                event: A,
                source: H,
                has_matcher: G ? 1 : 0
            }), Z()
        } catch (D) {
            W(D instanceof Error ? D.message : "Failed to add hook"), X(!1)
        }
    };
    if (J) return O7.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, O7.createElement(T, {
        flexDirection: "row",
        gap: 1
    }, O7.createElement(b9, null), O7.createElement(C, null, "Adding hook configuration…")));
    if (I) return O7.createElement(I6, {
        title: "Failed to add hook",
        onCancel: Y,
        color: "error",
        borderDimColor: !1
    }, O7.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, O7.createElement(C, null, I), O7.createElement(x0, {
        options: [{
            label: "OK",
            value: "ok"
        }],
        onChange: Y,
        onCancel: Y
    })));
    return O7.createElement(I6, {
        title: "Save hook configuration",
        onCancel: Y,
        borderDimColor: !1
    }, O7.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, O7.createElement(T, {
        flexDirection: "column",
        marginX: 2
    }, O7.createElement(C, null, "Event: ", A, " - ", Q), O7.createElement(C, null, "Matcher: ", G), O7.createElement(C, null, B.type === "command" ? "Command" : "Prompt", ":", " ", d$(B))), O7.createElement(C, null, "Where should this hook be saved?"), O7.createElement(x0, {
        options: K,
        onChange: (H) => V(H),
        onCancel: Y,
        visibleOptionCount: 3
    })))
}

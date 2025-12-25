function zW9({
    onClose: A
}) {
    let [Q, B] = MB.useState(null), [G, Z] = MB.useState(!0), [Y, J] = MB.useState(null), [X, I] = MB.useState("Overview"), [W, K] = MB.useState(null);
    if (MB.useEffect(() => {
            async function V() {
                try {
                    let H = await sI9();
                    B(H), Z(!1)
                } catch (H) {
                    let D = H instanceof Error ? H.message : "Failed to load stats";
                    J(D), Z(!1)
                }
            }
            V()
        }, []), x1((V, H) => {
            if (H.escape || H.ctrl && (V === "c" || V === "d")) A("Stats dialog dismissed", {
                display: "system"
            });
            if (H.tab) I((D) => D === "Overview" ? "Models" : "Overview");
            if (DG() && H.ctrl && V === "s" && Q) LY7(Q, X, K)
        }), G) return MB.default.createElement(T, {
        marginTop: 1
    }, MB.default.createElement(b9, null), MB.default.createElement(C, null, " Loading your Claude Code stats…"));
    if (Y) return MB.default.createElement(T, {
        marginTop: 1
    }, MB.default.createElement(C, {
        color: "error"
    }, "Failed to load stats: ", Y));
    if (!Q || Q.totalSessions === 0) return MB.default.createElement(T, {
        marginTop: 1
    }, MB.default.createElement(C, {
        color: "warning"
    }, "No stats available yet. Start using Claude Code!"));
    return MB.default.createElement(T, {
        flexDirection: "column",
        paddingX: 2,
        marginTop: 1
    }, MB.default.createElement(T, {
        flexDirection: "row",
        gap: 1,
        marginBottom: 1
    }, MB.default.createElement(w_, {
        title: "",
        color: "claude",
        defaultTab: "Overview"
    }, MB.default.createElement(fX, {
        title: "Overview"
    }, MB.default.createElement($Y7, {
        stats: Q
    })), MB.default.createElement(fX, {
        title: "Models"
    }, MB.default.createElement(qY7, {
        stats: Q
    })))), MB.default.createElement(T, null, MB.default.createElement(C, {
        dimColor: !0
    }, "esc to cancel", DG() && MB.default.createElement(MB.default.Fragment, null, " · ctrl+s to copy", W ? ` · ${W}` : ""))))
}


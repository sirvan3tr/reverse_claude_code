function y39({
    onClose: A
}) {
    let [Q, B] = YY.useState(null), [G, Z] = YY.useState(null), Y = xQ();
    if (YY.useEffect(() => {
            UWB().then(Z)
        }, [Q]), x1((I, W) => {
            if (W.escape && !Q) A()
        }), Q) return YY.default.createElement(S39, {
        categoryId: Q,
        onBack: () => B(null),
        onClose: A
    });
    let J = G ? G.explored / G.total : 0,
        X = G ? Math.round(G.explored / G.total * 100) : 0;
    return YY.default.createElement(T, {
        flexDirection: "column",
        paddingBottom: 1
    }, YY.default.createElement($8, {
        dividerColor: "suggestion",
        dividerDimColor: !0
    }), YY.default.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        gap: 1
    }, YY.default.createElement(T, {
        flexDirection: "column"
    }, YY.default.createElement(C, {
        bold: !0,
        color: "suggestion"
    }, "Discover Claude Code"), YY.default.createElement(C, {
        dimColor: !0
    }, "Explore features and track your progress")), G && YY.default.createElement(T, {
        flexDirection: "column",
        gap: 0
    }, YY.default.createElement(C, null, "You've explored", " ", YY.default.createElement(C, {
        bold: !0,
        color: "success"
    }, G.explored), " ", "of ", G.total, " features (", X, "%)"), YY.default.createElement(T, null, YY.default.createElement(NbA, {
        ratio: J,
        width: 40,
        fillColor: "success",
        emptyColor: "inactive"
    }))), YY.default.createElement(_39, {
        categories: ttA,
        stats: G?.byCategory ?? null,
        onSelect: B
    })), YY.default.createElement(T, {
        paddingX: 1
    }, YY.default.createElement(C, {
        dimColor: !0,
        italic: !0
    }, Y.pending ? YY.default.createElement(YY.default.Fragment, null, "Press ", Y.keyName, " again to exit") : YY.default.createElement(uB, null, YY.default.createElement(M0, {
        shortcut: "↑/↓",
        action: "navigate"
    }), YY.default.createElement(M0, {
        shortcut: "Enter",
        action: "explore"
    }), YY.default.createElement(M0, {
        shortcut: "Esc",
        action: "close"
    })))))
}

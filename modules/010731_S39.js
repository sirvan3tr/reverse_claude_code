function S39({
    categoryId: A,
    onBack: Q,
    onClose: B
}) {
    let [G, Z] = zJ.useState(0), [Y, J] = zJ.useState({}), X = xQ(), I = CWB(A), W = zJ.useMemo(() => zWB(A), [A]);
    if (zJ.useEffect(() => {
            Promise.all(W.map(async (K) => [K.id, await K.hasBeenUsed()])).then((K) => J(Object.fromEntries(K)))
        }, [W]), x1((K, V) => {
            if (V.escape) B();
            else if (V.backspace || V.delete) Q();
            else if (V.upArrow || K === "k") Z((H) => H > 0 ? H - 1 : W.length - 1);
            else if (V.downArrow || K === "j") Z((H) => H < W.length - 1 ? H + 1 : 0)
        }), !I) return zJ.default.createElement(C, {
        color: "error"
    }, "Category not found");
    return zJ.default.createElement(T, {
        flexDirection: "column",
        paddingBottom: 1
    }, zJ.default.createElement($8, {
        dividerColor: "suggestion",
        dividerDimColor: !0
    }), zJ.default.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        gap: 1
    }, zJ.default.createElement(T, {
        flexDirection: "column"
    }, zJ.default.createElement(C, {
        bold: !0,
        color: "suggestion"
    }, I.name), zJ.default.createElement(C, {
        dimColor: !0
    }, I.description)), zJ.default.createElement(T, {
        flexDirection: "column"
    }, W.map((K, V) => zJ.default.createElement(T39, {
        key: K.id,
        feature: K,
        isUsed: Y[K.id] ?? !1,
        isFocused: V === G
    })))), zJ.default.createElement(T, {
        paddingX: 1
    }, zJ.default.createElement(C, {
        dimColor: !0,
        italic: !0
    }, X.pending ? zJ.default.createElement(zJ.default.Fragment, null, "Press ", X.keyName, " again to exit") : zJ.default.createElement(uB, null, zJ.default.createElement(M0, {
        shortcut: "↑/↓",
        action: "navigate"
    }), zJ.default.createElement(M0, {
        shortcut: "Backspace",
        action: "back"
    }), zJ.default.createElement(M0, {
        shortcut: "Esc",
        action: "close"
    })))))
}

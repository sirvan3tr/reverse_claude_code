function GJ9({
    selectedEvent: A,
    selectedMatcher: Q,
    hooksForSelectedMatcher: B,
    hookEventMetadata: G,
    onSelect: Z,
    onCancel: Y
}) {
    let J = G.matcherMetadata !== void 0 ? `${A} - Matcher: ${Q}` : A;
    return xS.createElement(I6, {
        title: J,
        subtitle: G.description,
        onCancel: Y,
        borderDimColor: !1
    }, xS.createElement(T, {
        flexDirection: "column"
    }, xS.createElement(x0, {
        options: [{
            label: `+ Add new hook${G1.ellipsis}`,
            value: "add-new"
        }, ...B.map((X, I) => ({
            label: X.source === "pluginHook" ? `${d$(X.config)} (read-only)` : d$(X.config),
            value: I.toString(),
            description: X.source === "pluginHook" ? `${KO0(X.source)} - disable ${X.pluginName?X.pluginName:"plugin"} to remove` : KO0(X.source),
            disabled: X.source === "pluginHook"
        }))],
        onChange: (X) => {
            if (X === "add-new") Z(null);
            else {
                let I = parseInt(X, 10),
                    W = B[I];
                if (W) Z(W)
            }
        },
        onCancel: Y
    }), B.length === 0 && xS.createElement(T, {
        marginLeft: 2
    }, xS.createElement(C, {
        dimColor: !0
    }, "No hooks configured yet"))))
}

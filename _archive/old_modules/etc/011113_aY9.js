function aY9({
    selectedEvent: A,
    matchersForSelectedEvent: Q,
    hooksByEventAndMatcher: B,
    eventDescription: G,
    onSelect: Z,
    onCancel: Y
}) {
    let J = aL.useMemo(() => {
        return Q.map((X) => {
            let I = B[A]?.[X] || [],
                W = Array.from(new Set(I.map((K) => K.source)));
            return {
                matcher: X,
                sources: W,
                hookCount: I.length
            }
        })
    }, [Q, B, A]);
    return aL.createElement(I6, {
        title: `${A} - Tool Matchers`,
        subtitle: G,
        onCancel: Y,
        borderDimColor: !1
    }, aL.createElement(T, {
        flexDirection: "column"
    }, aL.createElement(x0, {
        options: [{
            label: `+ Add new matcher${G1.ellipsis}`,
            value: "add-new"
        }, ...J.map((X) => {
            return {
                label: `[${X.sources.map(rY9).join(", ")}] ${X.matcher}`,
                value: X.matcher,
                description: `${X.hookCount} hook${X.hookCount!==1?"s":""}`
            }
        })],
        onChange: (X) => {
            if (X === "add-new") Z(null);
            else Z(X)
        },
        onCancel: Y
    }), Q.length === 0 && aL.createElement(T, {
        marginLeft: 2
    }, aL.createElement(C, {
        dimColor: !0
    }, "No matchers configured yet"))))
}

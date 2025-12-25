function lo2({
    param: {
        thinking: A
    },
    addMargin: Q = !1,
    isTranscriptMode: B,
    verbose: G
}) {
    if (!A) return null;
    if (!(B || G)) return Vs.default.createElement(T, {
        marginTop: Q ? 1 : 0
    }, Vs.default.createElement(C, {
        dimColor: !0,
        italic: !0
    }, "∴ Thinking (ctrl+o to expand)"));
    return Vs.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        marginTop: Q ? 1 : 0,
        width: "100%"
    }, Vs.default.createElement(C, {
        dimColor: !0,
        italic: !0
    }, "∴ Thinking…"), Vs.default.createElement(T, {
        paddingLeft: 2
    }, Vs.default.createElement(C, {
        dimColor: !0,
        italic: !0
    }, Vs.default.createElement(T$, null, A))))
}

function AF9({
    messages: A
}) {
    if (A.length === 0) return null;
    return w8.default.createElement(T, {
        flexDirection: "column",
        gap: 0,
        marginBottom: 1
    }, w8.default.createElement(T, null, w8.default.createElement(C, {
        color: "warning"
    }, G1.warning, " Setup notes:")), A.map((Q, B) => w8.default.createElement(T, {
        key: B,
        marginLeft: 2
    }, w8.default.createElement(C, {
        dimColor: !0
    }, "• ", Q))))
}


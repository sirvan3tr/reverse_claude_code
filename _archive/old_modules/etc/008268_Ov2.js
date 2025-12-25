function Ov2({
    onDone: A
}) {
    return x1((Q, B) => {
        if (B.ctrl && (Q === "c" || Q === "d") || B.escape) A()
    }), xr.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        padding: 1,
        borderDimColor: !0
    }, xr.default.createElement(T, {
        marginBottom: 1,
        flexDirection: "column"
    }, xr.default.createElement(C, {
        bold: !0
    }, "You've spent $5 on the Anthropic API this session."), xr.default.createElement(C, null, "Learn more about how to monitor your spending:"), xr.default.createElement(X9, {
        url: "https://code.claude.com/docs/en/costs"
    })), xr.default.createElement(T, null, xr.default.createElement(x0, {
        options: [{
            value: "ok",
            label: "Got it, thanks!"
        }],
        onChange: A,
        onCancel: A
    })))
}

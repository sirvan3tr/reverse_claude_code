function n47({
    runningIDEs: A,
    onSelectIDE: Q,
    onDone: B
}) {
    let G = xQ(),
        [Z, Y] = R4.useState(A[0] ?? ""),
        J = R4.useCallback((I) => {
            Q(I)
        }, [Q]),
        X = A.map((I) => ({
            label: oH(I),
            value: I
        }));
    return x1((I, W) => {
        if (W.escape) B("IDE selection cancelled", {
            display: "system"
        })
    }), R4.default.createElement(R4.default.Fragment, null, R4.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderColor: "ide",
        marginTop: 1,
        paddingX: 2,
        paddingY: 1,
        width: "100%"
    }, R4.default.createElement(T, {
        marginBottom: 1
    }, R4.default.createElement(C, {
        color: "ide"
    }, "Select IDE to install extension:")), R4.default.createElement(T, {
        flexDirection: "column",
        paddingX: 1
    }, R4.default.createElement(x0, {
        defaultFocusValue: Z,
        options: X,
        onFocus: (I) => Y(I),
        onChange: (I) => {
            Y(I), J(I)
        },
        onCancel: () => B("IDE selection cancelled", {
            display: "system"
        })
    }))), R4.default.createElement(T, {
        paddingLeft: 3
    }, R4.default.createElement(C, {
        dimColor: !0
    }, G.pending ? R4.default.createElement(R4.default.Fragment, null, "Press ", G.keyName, " again to exit") : R4.default.createElement(R4.default.Fragment, null, "Enter to confirm · Esc to cancel"))))
}


function C59({
    onComplete: A
}) {
    let Q = xQ(),
        B = _Z.useCallback((Z) => {
            let Y = Z === "yes";
            if (Y) d0((J) => ({
                ...J,
                autoConnectIde: !1
            }));
            A(Y)
        }, [A]);
    return x1((Z, Y) => {
        if (Y.escape) A(!1)
    }), _Z.default.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, _Z.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderColor: "ide",
        paddingX: 2,
        paddingY: 1,
        width: "100%"
    }, _Z.default.createElement(T, {
        marginBottom: 1
    }, _Z.default.createElement(C, {
        color: "ide"
    }, "Do you wish to disable auto-connect to IDE?")), _Z.default.createElement(T, {
        flexDirection: "column",
        paddingX: 1
    }, _Z.default.createElement(x0, {
        options: [{
            label: "Yes",
            value: "yes"
        }, {
            label: "No",
            value: "no"
        }],
        onChange: B,
        defaultValue: "yes",
        onCancel: () => A(!1)
    })), _Z.default.createElement(T, {
        marginTop: 1
    }, _Z.default.createElement(C, {
        dimColor: !0
    }, "You can also configure this in /config"))), _Z.default.createElement(T, {
        paddingX: 1
    }, _Z.default.createElement(C, {
        dimColor: !0
    }, Q.pending ? _Z.default.createElement(_Z.default.Fragment, null, "Press ", Q.keyName, " again to exit") : "Enter to confirm")))
}


function eI7({
    filePath: A,
    errorDescription: Q,
    onExit: B,
    onReset: G
}) {
    x1((J, X) => {
        if (X.escape) B()
    });
    let Z = xQ();
    return dz.default.createElement(dz.default.Fragment, null, dz.default.createElement(T, {
        flexDirection: "column",
        borderColor: "error",
        borderStyle: "round",
        padding: 1,
        width: 70,
        gap: 1
    }, dz.default.createElement(C, {
        bold: !0
    }, "Configuration Error"), dz.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, dz.default.createElement(C, null, "The configuration file at ", dz.default.createElement(C, {
        bold: !0
    }, A), " contains invalid JSON."), dz.default.createElement(C, null, Q)), dz.default.createElement(T, {
        flexDirection: "column"
    }, dz.default.createElement(C, {
        bold: !0
    }, "Choose an option:"), dz.default.createElement(x0, {
        options: [{
            label: "Exit and fix manually",
            value: "exit"
        }, {
            label: "Reset with default configuration",
            value: "reset"
        }],
        onChange: (J) => {
            if (J === "exit") B();
            else G()
        },
        onCancel: B
    }))), Z.pending ? dz.default.createElement(C, {
        dimColor: !0
    }, "Press ", Z.keyName, " again to exit") : dz.default.createElement(IW, null))
}

function M89({
    directoryPath: A,
    onRemove: Q,
    onCancel: B,
    permissionContext: G,
    setPermissionContext: Z
}) {
    let Y = xQ();
    x1((I, W) => {
        if (W.escape) B()
    });
    let J = eq0.useCallback(() => {
            let I = WW(G, {
                type: "removeDirectories",
                directories: [A],
                destination: "session"
            });
            Z(I), Q()
        }, [A, G, Z, Q]),
        X = eq0.useCallback((I) => {
            if (I === "yes") J();
            else B()
        }, [J, B]);
    return vY.createElement(vY.Fragment, null, vY.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        paddingLeft: 1,
        paddingRight: 1,
        borderColor: "error"
    }, vY.createElement(C, {
        bold: !0,
        color: "error"
    }, "Remove directory from workspace?"), vY.createElement(T, {
        marginY: 1,
        marginX: 2,
        flexDirection: "column"
    }, vY.createElement(C, {
        bold: !0
    }, A)), vY.createElement(C, null, "Claude Code will no longer have access to files in this directory."), vY.createElement(T, {
        marginY: 1
    }, vY.createElement(x0, {
        onChange: X,
        onCancel: B,
        options: [{
            label: "Yes",
            value: "yes"
        }, {
            label: "No",
            value: "no"
        }]
    }))), vY.createElement(T, {
        marginLeft: 3
    }, Y.pending ? vY.createElement(C, {
        dimColor: !0
    }, "Press ", Y.keyName, " again to exit") : vY.createElement(C, {
        dimColor: !0
    }, "↑/↓ to select · Enter to confirm · Esc to cancel")))
}

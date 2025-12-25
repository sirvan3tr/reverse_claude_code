function Te2() {
    let [A, Q] = TS.useState(iE.getInstance().getStatus());
    if (TS.useEffect(() => {
            return iE.getInstance().subscribe(Q)
        }, []), !A.isAuthenticating && !A.error && A.output.length === 0) return null;
    if (!A.isAuthenticating && !A.error) return null;
    return TS.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderColor: "permission",
        paddingX: 1,
        marginY: 1
    }, TS.default.createElement(C, {
        bold: !0,
        color: "permission"
    }, "AWS Authentication"), A.output.length > 0 && TS.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, A.output.slice(-5).map((B, G) => TS.default.createElement(C, {
        key: G,
        dimColor: !0
    }, B))), A.error && TS.default.createElement(T, {
        marginTop: 1
    }, TS.default.createElement(C, {
        color: "error"
    }, A.error)))
}

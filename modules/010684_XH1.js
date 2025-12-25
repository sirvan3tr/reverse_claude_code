function XH1({
    initialStyle: A,
    onComplete: Q,
    onCancel: B,
    isStandaloneCommand: G
}) {
    let [Z, Y] = a4A.useState([]), [J, X] = a4A.useState(!0);
    a4A.useEffect(() => {
        d4A(t1()).then((W) => {
            let K = I39(W);
            Y(K), X(!1)
        }).catch(() => {
            let W = I39(x4A);
            Y(W), X(!1)
        })
    }, []);
    let I = a4A.useCallback((W) => {
        Q(W)
    }, [Q]);
    return cL.createElement(I6, {
        title: "Preferred output style",
        onCancel: B,
        borderDimColor: !0,
        hideInputGuide: !G,
        hideBorder: !G
    }, cL.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, cL.createElement(T, {
        marginTop: 1
    }, cL.createElement(C, {
        dimColor: !0
    }, "This changes how Claude Code communicates with you")), J ? cL.createElement(C, {
        dimColor: !0
    }, "Loading output styles…") : cL.createElement(x0, {
        options: Z,
        onChange: I,
        onCancel: B,
        visibleOptionCount: 10,
        defaultValue: A
    })))
}

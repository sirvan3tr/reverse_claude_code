function HkA(A) {
    let Q = Xs(),
        B = xQ(() => A.onDone(!1, Q));
    return x1((G, Z) => {
        if (Z.escape) A.onDone(!1, Q)
    }), kz.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, kz.createElement(Fr, {
        onDone: () => A.onDone(!0, Q),
        startingMessage: A.startingMessage
    }), kz.createElement(T, {
        marginLeft: 1
    }, kz.createElement(C, {
        dimColor: !0
    }, B.pending ? kz.createElement(kz.Fragment, null, "Press ", B.keyName, " again to exit") : "")))
}

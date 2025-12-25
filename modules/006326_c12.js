function c12(A, Q, {
    verbose: B
}) {
    if (!A || A.length === 0) return X$.createElement(T, {
        justifyContent: "space-between",
        overflowX: "hidden",
        width: "100%"
    }, X$.createElement(T, {
        flexDirection: "row"
    }, X$.createElement(C, null, "  ⎿  "), X$.createElement(C, {
        dimColor: !0
    }, "(No resources found)")));
    let G = JSON.stringify(A, null, 2);
    return X$.createElement(Yz, {
        content: G,
        verbose: B
    })
}

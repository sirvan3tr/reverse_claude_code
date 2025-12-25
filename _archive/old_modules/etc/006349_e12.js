function e12(A, Q, {
    verbose: B
}) {
    if (!A || !A.contents || A.contents.length === 0) return eN.createElement(T, {
        justifyContent: "space-between",
        overflowX: "hidden",
        width: "100%"
    }, eN.createElement(k0, {
        height: 1
    }, eN.createElement(C, {
        dimColor: !0
    }, "(No content)")));
    let G = JSON.stringify(A, null, 2);
    return eN.createElement(Yz, {
        content: G,
        verbose: B
    })
}

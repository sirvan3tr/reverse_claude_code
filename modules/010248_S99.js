function S99(A) {
    let Q = [];
    if (A.resume) Q.push(n0.createElement(T, {
        key: "resume",
        flexWrap: "nowrap",
        marginLeft: 1
    }, n0.createElement(C, {
        dimColor: !0
    }, "resuming ", A.resume)));
    if (A.model) {
        let B = $K(A.model),
            G = p3();
        if (B !== G) Q.push(n0.createElement(T, {
            key: "model",
            flexWrap: "nowrap",
            marginLeft: 1
        }, n0.createElement(C, {
            dimColor: !0
        }, wC(B))))
    }
    if (Q.length === 0) return null;
    return n0.createElement(n0.Fragment, null, Q)
}


function kV0({
    message: A,
    mode: Q,
    isConnected: B,
    messageColor: G,
    glimmerIndex: Z,
    flashOpacity: Y,
    shimmerColor: J,
    stalledIntensity: X = 0
}) {
    if (!A) return null;
    if (B === !1) return RI.createElement(C, {
        color: G
    }, A, " ");
    if (X > 0) {
        let K = N9A({
                r: 215,
                g: 119,
                b: 87
            }, {
                r: 171,
                g: 43,
                b: 63
            }, X),
            V = tVA(K);
        return RI.createElement(RI.Fragment, null, RI.createElement(C, {
            color: V
        }, A), RI.createElement(C, {
            color: V
        }, " "))
    }
    return RI.createElement(RI.Fragment, null, A.split("").map((I, W) => {
        if (Q === "tool-use") return RI.createElement(xV0, {
            key: W,
            char: I,
            flashOpacity: Y
        });
        else return RI.createElement(eVA, {
            key: W,
            char: I,
            index: W,
            glimmerIndex: Z,
            messageColor: G,
            shimmerColor: J
        })
    }), RI.createElement(C, {
        color: G
    }, " "))
}

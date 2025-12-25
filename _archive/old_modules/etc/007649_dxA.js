function dxA({
    frame: A,
    messageColor: Q,
    stalledIntensity: B = 0,
    isConnected: G
}) {
    let Z = MM2[A % MM2.length];
    if (G === !1) return wL.createElement(T, {
        flexWrap: "wrap",
        height: 1,
        width: 2
    }, wL.createElement(C, {
        color: Q
    }, Z));
    if (B > 0) {
        let X = N9A({
            r: 215,
            g: 119,
            b: 87
        }, {
            r: 171,
            g: 43,
            b: 63
        }, B);
        return wL.createElement(T, {
            flexWrap: "wrap",
            height: 1,
            width: 2
        }, wL.createElement(C, {
            color: tVA(X)
        }, Z))
    }
    return wL.createElement(T, {
        flexWrap: "wrap",
        height: 1,
        width: 2
    }, wL.createElement(C, {
        color: Q
    }, Z))
}

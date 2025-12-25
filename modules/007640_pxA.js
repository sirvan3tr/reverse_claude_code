function pxA(A, Q, B, G) {
    let Z = AHA.useRef(Date.now()),
        [Y, J] = AHA.useState(A === "requesting" ? -1 : 10),
        X = AHA.useMemo(() => {
            if (A === "requesting") return 50;
            return 200
        }, [A]);
    return s7(() => {
        if (B === !1 || G) return;
        let I = Date.now() - Z.current,
            W = Math.floor(I / X),
            K = Q.length,
            V = K + 20;
        if (A === "requesting") {
            let H = W % V - 10;
            J(H)
        } else {
            let H = K + 10 - W % V;
            J(H)
        }
    }, X), Y
}

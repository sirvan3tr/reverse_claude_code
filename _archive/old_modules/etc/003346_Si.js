function Si(A) {
    let {
        items: Q,
        children: B
    } = A, G = bM.useContext(nU), [Z, Y] = bM.useState(0), J = bM.useMemo(() => {
        return Q.slice(Z)
    }, [Q, Z]);
    if (bM.useLayoutEffect(() => {
            Y(Q.length)
        }, [Q.length]), G) {
        let I = Q.map((W, K) => B(W, K));
        return bM.default.createElement("ink-box", {
            style: {
                flexDirection: "column"
            }
        }, I)
    }
    let X = J.map((I, W) => {
        return B(I, Z + W)
    });
    return bM.default.createElement(DKB, null, bM.default.createElement("ink-box", {
        internal_static: !0,
        style: {
            position: "absolute",
            flexDirection: "column"
        }
    }, X))
}

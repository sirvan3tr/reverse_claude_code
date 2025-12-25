function ql2({
    text: A,
    highlights: Q = []
}) {
    let B = $l2(A, Q),
        G = pxA("requesting", A, !0, !1);
    return xI.createElement(xI.Fragment, null, B.map((Z, Y) => {
        if (!Z.highlight) return xI.createElement(C, {
            key: Y
        }, xI.createElement(_3, null, Z.text));
        let {
            style: J
        } = Z.highlight;
        if (J.type === "rainbow") return Z.text.split("").map((X, I) => {
            let W = Z.start + I,
                K = kHA(I, !1),
                V = kHA(I, !0);
            return xI.createElement(eVA, {
                key: `${Y}-${I}`,
                char: X,
                index: W,
                glimmerIndex: G,
                messageColor: K,
                shimmerColor: V
            })
        });
        else if (J.type === "shimmer") return Z.text.split("").map((X, I) => {
            let W = Z.start + I;
            return xI.createElement(eVA, {
                key: `${Y}-${I}`,
                char: X,
                index: W,
                glimmerIndex: G,
                messageColor: J.baseColor,
                shimmerColor: J.shimmerColor
            })
        });
        else if (J.type === "solid") return xI.createElement(C, {
            key: Y,
            color: J.color
        }, xI.createElement(_3, null, Z.text));
        return xI.createElement(C, {
            key: Y
        }, xI.createElement(_3, null, Z.text))
    }))
}

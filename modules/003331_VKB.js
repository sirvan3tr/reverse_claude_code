function VKB({
    bold: A,
    dim: Q,
    children: B,
    ...G
}) {
    if (Q) return kM.default.createElement(iU, {
        ...G,
        dim: !0
    }, B);
    if (A) return kM.default.createElement(iU, {
        ...G,
        bold: !0
    }, B);
    return kM.default.createElement(iU, {
        ...G
    }, B)
}

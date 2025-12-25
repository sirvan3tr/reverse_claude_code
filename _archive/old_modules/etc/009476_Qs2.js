function Qs2({
    feeds: A,
    maxWidth: Q
}) {
    let B = A.map((Y) => tr2(Y)),
        G = Math.max(...B),
        Z = Math.min(G, Q);
    return _S.createElement(T, {
        flexDirection: "column"
    }, A.map((Y, J) => _S.createElement(_S.Fragment, {
        key: J
    }, _S.createElement(er2, {
        config: Y,
        actualWidth: Z
    }), J < A.length - 1 && _S.createElement($8, {
        dividerColor: "claude"
    }))))
}

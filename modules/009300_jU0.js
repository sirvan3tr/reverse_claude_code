function jU0({
    addMargin: A,
    param: {
        text: Q
    }
}) {
    let B = Q9(Q, "summary");
    if (!B) return null;
    let G = Q9(Q, "status"),
        Z = _A7(G);
    return N4A.createElement(T, {
        marginTop: A ? 1 : 0,
        width: "100%"
    }, N4A.createElement(C, {
        color: Z
    }, yX), N4A.createElement(C, null, " ", B))
}

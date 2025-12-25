function eVA({
    char: A,
    index: Q,
    glimmerIndex: B,
    messageColor: G,
    shimmerColor: Z
}) {
    let Y = Q === B,
        J = Math.abs(Q - B) === 1;
    return vV0.createElement(C, {
        color: Y || J ? Z : G
    }, A)
}

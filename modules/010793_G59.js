function G59(A) {
    let Q = g47(),
        B = t1(),
        G = A.startsWith(Q) ? "~" + A.slice(Q.length) : null,
        Z = A.startsWith(B) ? "./" + u47(B, A) : null;
    if (G && Z) return G.length <= Z.length ? G : Z;
    return G || Z || A
}

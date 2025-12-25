function Ve(A, Q, B) {
    if (!Q) return A;
    let G = B && B.encode || ZQ4;
    if (o1.isFunction(B)) B = {
        serialize: B
    };
    let Z = B && B.serialize,
        Y;
    if (Z) Y = Z(Q, B);
    else Y = o1.isURLSearchParams(Q) ? Q.toString() : new c0Q(Q, B).toString(G);
    if (Y) {
        let J = A.indexOf("#");
        if (J !== -1) A = A.slice(0, J);
        A += (A.indexOf("?") === -1 ? "?" : "&") + Y
    }
    return A
}

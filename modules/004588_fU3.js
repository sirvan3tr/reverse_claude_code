function fU3(A, Q) {
    if (!Q) return A;
    let B = new URL(A),
        G = B.pathname;
    if (!G.endsWith("/")) G = `${G}/`;
    if (Q.startsWith("/")) Q = Q.substring(1);
    let Z = Q.indexOf("?");
    if (Z !== -1) {
        let Y = Q.substring(0, Z),
            J = Q.substring(Z + 1);
        if (G = G + Y, J) B.search = B.search ? `${B.search}&${J}` : J
    } else G = G + Q;
    return B.pathname = G, B.toString()
}


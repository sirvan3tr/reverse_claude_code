function LCB(A) {
    let Q = A.match(/^([^{]*)\{([^}]+)\}(.*)$/);
    if (!Q) return [A];
    let B = Q[1] || "",
        G = Q[2] || "",
        Z = Q[3] || "",
        Y = G.split(",").map((X) => X.trim()),
        J = [];
    for (let X of Y) {
        let I = B + X + Z,
            W = LCB(I);
        J.push(...W)
    }
    return J
}


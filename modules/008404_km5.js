function km5(A) {
    let Q = sI(A, (Z) => `$${Z}`);
    if (!Q.success) return [];
    let B = Q.tokens,
        G = [];
    for (let Z of B)
        if (typeof Z === "string") G.push(Z);
        else if (typeof Z === "object" && Z !== null && "op" in Z && Z.op === "glob" && "pattern" in Z) G.push(String(Z.pattern));
    return G
}


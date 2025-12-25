function Ek2(A) {
    let {
        type: Q,
        children: B,
        parent: G
    } = A;
    if (JE0.has(Q)) return A;
    if (Q === "variable_assignment" && G) return G.children.find((Z) => Z && JE0.has(Z.type) && Z.startIndex > A.startIndex) ?? null;
    if (Q === "pipeline" || Q === "redirected_statement") return B.find((Z) => Z && JE0.has(Z.type)) ?? null;
    for (let Z of B) {
        let Y = Z && Ek2(Z);
        if (Y) return Y
    }
    return null
}


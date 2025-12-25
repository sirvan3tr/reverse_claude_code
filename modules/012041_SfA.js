function SfA(A, Q) {
    if (A.length === 0) return "";
    let B = Q === 0 ? void 0 : Q;
    if (!B || A.length <= B) {
        if (A.length === 1) return A[0];
        if (A.length === 2) return `${A[0]} and ${A[1]}`;
        let Y = A[A.length - 1];
        return `${A.slice(0,-1).join(", ")}, and ${Y}`
    }
    let G = A.slice(0, B),
        Z = A.length - B;
    if (G.length === 1) return `${G[0]} and ${Z} more`;
    return `${G.join(", ")}, and ${Z} more`
}


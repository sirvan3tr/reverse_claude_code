function C49(A, Q = 0) {
    let B = [],
        G = "  ".repeat(Q),
        Z = cDA(A.kind),
        Y = `${G}${A.name} (${Z})`;
    if (A.detail) Y += ` ${A.detail}`;
    let J = A.range.start.line + 1;
    if (Y += ` - Line ${J}`, B.push(Y), A.children && A.children.length > 0)
        for (let X of A.children) B.push(...C49(X, Q + 1));
    return B
}


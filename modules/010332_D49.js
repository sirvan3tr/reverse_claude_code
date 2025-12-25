function D49(A, Q) {
    if (!A.uri) return k("formatCallHierarchyItem: CallHierarchyItem has undefined URI", {
        level: "warn"
    }), `${A.name} (${cDA(A.kind)}) - <unknown location>`;
    let B = VbA(A.uri, Q),
        G = A.range.start.line + 1,
        Z = cDA(A.kind),
        Y = `${A.name} (${Z}) - ${B}:${G}`;
    if (A.detail) Y += ` [${A.detail}]`;
    return Y
}


function NH1(A) {
    let Q = A.replace(/\s*\(MCP\)\s*$/, "");
    Q = Q.trim();
    let B = Q.indexOf(" - ");
    if (B !== -1) return Q.substring(B + 3).trim();
    return Q
}


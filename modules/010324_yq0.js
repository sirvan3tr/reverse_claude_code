function yq0(A, Q) {
    if (!A) return "No definition found. This may occur if the cursor is not on a symbol, or if the definition is in an external library not indexed by the LSP server.";
    if (Array.isArray(A)) {
        let G = A.map((X) => H49(X) ? V49(X) : X),
            Z = G.filter((X) => !X || !X.uri);
        if (Z.length > 0) k(`formatGoToDefinitionResult: Filtering out ${Z.length} invalid location(s) - this should have been caught earlier`, {
            level: "warn"
        });
        let Y = G.filter((X) => X && X.uri);
        if (Y.length === 0) return "No definition found. This may occur if the cursor is not on a symbol, or if the definition is in an external library not indexed by the LSP server.";
        if (Y.length === 1) return `Defined in ${gV1(Y[0],Q)}`;
        let J = Y.map((X) => `  ${gV1(X,Q)}`).join(`
`);
        return `Found ${Y.length} definitions:
${J}`
    }
    let B = H49(A) ? V49(A) : A;
    return `Defined in ${gV1(B,Q)}`
}


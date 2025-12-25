function z49(A, Q) {
    if (!A) return "No hover information available. This may occur if the cursor is not on a symbol, or if the LSP server has not fully indexed the file.";
    let B = Z27(A.contents);
    if (A.range) {
        let G = A.range.start.line + 1,
            Z = A.range.start.character + 1;
        return `Hover info at ${G}:${Z}:

${B}`
    }
    return B
}


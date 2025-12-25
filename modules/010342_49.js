function _49(A, {
    verbose: Q
}) {
    if (!A.operation) return null;
    let B = [];
    if ((A.operation === "goToDefinition" || A.operation === "findReferences" || A.operation === "hover" || A.operation === "goToImplementation") && A.filePath && A.line !== void 0 && A.character !== void 0) {
        let G = O49(A.filePath, A.line - 1, A.character - 1),
            Z = Q ? A.filePath : r3(A.filePath);
        if (G) B.push(`operation: "${A.operation}"`), B.push(`symbol: "${G}"`), B.push(`in: "${Z}"`);
        else B.push(`operation: "${A.operation}"`), B.push(`file: "${Z}"`), B.push(`position: ${A.line}:${A.character}`);
        return B.join(", ")
    }
    if (B.push(`operation: "${A.operation}"`), A.filePath) {
        let G = Q ? A.filePath : r3(A.filePath);
        B.push(`file: "${G}"`)
    }
    return B.join(", ")
}


function $49(A, Q) {
    if (!A || A.length === 0) return "No symbols found in document. This may occur if the file is empty, not supported by the LSP server, or if the server has not fully indexed the file.";
    let B = A[0];
    if (B && "location" in B) return vq0(A, Q);
    let Z = ["Document symbols:"];
    for (let Y of A) Z.push(...C49(Y));
    return Z.join(`
`)
}


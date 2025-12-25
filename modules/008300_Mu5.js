function Mu5(A, Q, B, G) {
    let Z = G === "single",
        Y = PdB({
            filePath: A,
            oldContent: Q,
            newContent: B,
            singleHunk: Z
        });
    if (Y.length === 0) return [];
    if (Z && Y.length > 1) t(Error(`Unexpected number of hunks: ${Y.length}. Expected 1 hunk.`));
    return nY2(Y)
}

function Cu5(A, Q, B) {
    let G = A.findIndex((I) => I.uuid === Q);
    if (G === -1) return;
    let Z = B ? A.findIndex((I) => I.uuid === B) : A.length;
    if (Z === -1) Z = A.length;
    let Y = [],
        J = 0,
        X = 0;
    for (let I = G + 1; I < Z; I++) {
        let W = A[I];
        if (!W || !xv2(W)) continue;
        let K = W.toolUseResult;
        if (!K || !K.filePath || !K.structuredPatch) continue;
        if (!Y.includes(K.filePath)) Y.push(K.filePath);
        try {
            if ("type" in K && K.type === "create") J += K.content.split(/\r?\n/).length;
            else
                for (let V of K.structuredPatch) {
                    let H = V.lines.filter((F) => F.startsWith("+")).length,
                        D = V.lines.filter((F) => F.startsWith("-")).length;
                    J += H, X += D
                }
        } catch {
            continue
        }
    }
    return {
        filesChanged: Y,
        insertions: J,
        deletions: X
    }
}


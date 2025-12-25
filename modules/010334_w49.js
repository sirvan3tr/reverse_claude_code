function w49(A, Q) {
    if (!A || A.length === 0) return "No incoming calls found (nothing calls this function)";
    let B = [`Found ${A.length} incoming call${A.length===1?"":"s"}:`],
        G = new Map;
    for (let Z of A) {
        if (!Z.from) {
            k("formatIncomingCallsResult: CallHierarchyIncomingCall has undefined from field", {
                level: "warn"
            });
            continue
        }
        let Y = VbA(Z.from.uri, Q),
            J = G.get(Y);
        if (J) J.push(Z);
        else G.set(Y, [Z])
    }
    for (let [Z, Y] of G) {
        B.push(`
${Z}:`);
        for (let J of Y) {
            if (!J.from) continue;
            let X = cDA(J.from.kind),
                I = J.from.range.start.line + 1,
                W = `  ${J.from.name} (${X}) - Line ${I}`;
            if (J.fromRanges && J.fromRanges.length > 0) {
                let K = J.fromRanges.map((V) => `${V.start.line+1}:${V.start.character+1}`).join(", ");
                W += ` [calls at: ${K}]`
            }
            B.push(W)
        }
    }
    return B.join(`
`)
}


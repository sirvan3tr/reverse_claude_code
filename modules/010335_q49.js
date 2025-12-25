function q49(A, Q) {
    if (!A || A.length === 0) return "No outgoing calls found (this function calls nothing)";
    let B = [`Found ${A.length} outgoing call${A.length===1?"":"s"}:`],
        G = new Map;
    for (let Z of A) {
        if (!Z.to) {
            k("formatOutgoingCallsResult: CallHierarchyOutgoingCall has undefined to field", {
                level: "warn"
            });
            continue
        }
        let Y = VbA(Z.to.uri, Q),
            J = G.get(Y);
        if (J) J.push(Z);
        else G.set(Y, [Z])
    }
    for (let [Z, Y] of G) {
        B.push(`
${Z}:`);
        for (let J of Y) {
            if (!J.to) continue;
            let X = cDA(J.to.kind),
                I = J.to.range.start.line + 1,
                W = `  ${J.to.name} (${X}) - Line ${I}`;
            if (J.fromRanges && J.fromRanges.length > 0) {
                let K = J.fromRanges.map((V) => `${V.start.line+1}:${V.start.character+1}`).join(", ");
                W += ` [called from: ${K}]`
            }
            B.push(W)
        }
    }
    return B.join(`
`)
}

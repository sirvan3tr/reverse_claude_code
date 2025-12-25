function vs5(A) {
    let Q = new Map;
    if (!A.trim()) return Q;
    let B = A.split(/^diff --git /m).filter(Boolean);
    for (let G of B) {
        if (Q.size >= h$0) break;
        if (G.length > Ps5) continue;
        let Z = G.split(`
`),
            Y = Z[0]?.match(/^a\/(.+?) b\/(.+)$/);
        if (!Y) continue;
        let J = Y[2] ?? Y[1] ?? "",
            X = [],
            I = null,
            W = 0;
        for (let K = 1; K < Z.length; K++) {
            let V = Z[K] ?? "",
                H = V.match(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/);
            if (H) {
                if (I) X.push(I);
                I = {
                    oldStart: parseInt(H[1] ?? "0", 10),
                    oldLines: parseInt(H[2] ?? "1", 10),
                    newStart: parseInt(H[3] ?? "0", 10),
                    newLines: parseInt(H[4] ?? "1", 10),
                    lines: []
                };
                continue
            }
            if (V.startsWith("index ") || V.startsWith("---") || V.startsWith("+++") || V.startsWith("new file") || V.startsWith("deleted file") || V.startsWith("old mode") || V.startsWith("new mode") || V.startsWith("Binary files")) continue;
            if (I && (V.startsWith("+") || V.startsWith("-") || V.startsWith(" ") || V === "")) {
                if (W >= Ss5) continue;
                I.lines.push(V), W++
            }
        }
        if (I) X.push(I);
        if (X.length > 0) Q.set(J, X)
    }
    return Q
}

function pm5(A) {
    let Q = A.match(/^\s*sed\s+/);
    if (!Q) return !1;
    let B = A.slice(Q[0].length),
        G = sI(B);
    if (!G.success) return !0;
    let Z = G.tokens;
    try {
        let Y = 0,
            J = !1;
        for (let X = 0; X < Z.length; X++) {
            let I = Z[X];
            if (typeof I !== "string" && typeof I !== "object") continue;
            if (typeof I === "object" && I !== null && "op" in I && I.op === "glob") return !0;
            if (typeof I !== "string") continue;
            if ((I === "-e" || I === "--expression") && X + 1 < Z.length) {
                J = !0, X++;
                continue
            }
            if (I.startsWith("--expression=")) {
                J = !0;
                continue
            }
            if (I.startsWith("-e=")) {
                J = !0;
                continue
            }
            if (I.startsWith("-")) continue;
            if (Y++, J) return !0;
            if (Y > 1) return !0
        }
        return !1
    } catch (Y) {
        return !0
    }
}


function IJ7(A) {
    let {
        processedCommand: Q
    } = XM0(A), B = sI(Q.replaceAll('"', `"${VM0}`).replaceAll("'", `'${KM0}`), (Z) => `$${Z}`);
    if (!B.success) return !1;
    let G = B.tokens;
    for (let Z = 0; Z < G.length; Z++) {
        let Y = G[Z],
            J = G[Z + 1];
        if (Y === void 0) continue;
        if (typeof Y === "string") continue;
        if ("comment" in Y) return !1;
        if ("op" in Y) {
            if (Y.op === "glob") continue;
            else if (hW9.has(Y.op)) continue;
            else if (Y.op === ">&") {
                if (J !== void 0 && typeof J === "string" && KfA.has(J.trim())) continue
            } else if (Y.op === ">") continue;
            else if (Y.op === ">>") continue;
            return !1
        }
    }
    return !0
}


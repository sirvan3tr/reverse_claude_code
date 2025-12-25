function uu5(A) {
    if (!eF0.test(A)) return !1;
    let Q = /\$\(cat\s*<<-?\s*(?:'+([A-Za-z_]\w*)'+|\\([A-Za-z_]\w*))/g,
        B, G = [];
    while ((B = Q.exec(A)) !== null) {
        let Y = B[1] || B[2];
        if (Y) G.push({
            start: B.index,
            delimiter: Y
        })
    }
    if (G.length === 0) return !1;
    for (let {
            start: Y,
            delimiter: J
        }
        of G) {
        let X = A.substring(Y),
            I = J.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        if (!new RegExp(`(?:
|^[^\\n]*
)${I}\\s*\\)`).test(X)) return !1;
        let K = new RegExp(`^\\$\\(cat\\s*<<-?\\s*(?:'+${I}'+|\\\\${I})[^\\n]*\\n(?:[\\s\\S]*?\\n)?${I}\\s*\\)`);
        if (!X.match(K)) return !1
    }
    let Z = A;
    for (let {
            delimiter: Y
        }
        of G) {
        let J = Y.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
            X = new RegExp(`\\$\\(cat\\s*<<-?\\s*(?:'+${J}'+|\\\\${J})[^\\n]*\\n(?:[\\s\\S]*?\\n)?${J}\\s*\\)`);
        Z = Z.replace(X, "")
    }
    if (/\$\(/.test(Z)) return !1;
    if (/\${/.test(Z)) return !1;
    return !0
}


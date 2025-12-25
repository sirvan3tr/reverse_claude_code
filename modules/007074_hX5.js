function hX5(A, Q) {
    let B = a71(rY0(), `${A}-agent-${A}.json`),
        G = a71(rY0(), `${Q}-agent-${Q}.json`);
    try {
        let Z = $Y2(B);
        if (Z.length === 0) return !1;
        return UY2(Z, G), !0
    } catch (Z) {
        return t(Z instanceof Error ? Z : Error(String(Z))), !1
    }
}


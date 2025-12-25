function gFB(A) {
    if (!u23.includes(A.source)) return !1;
    let Q = s5(A.ruleValue),
        B = gB(A.source);
    if (!B || !B.permissions) return !1;
    let G = B.permissions[A.ruleBehavior];
    if (!G || !G.includes(Q)) return !1;
    try {
        let Z = {
                ...B,
                permissions: {
                    ...B.permissions,
                    [A.ruleBehavior]: G.filter((J) => J !== Q)
                }
            },
            {
                error: Y
            } = nB(A.source, Z);
        if (Y) return !1;
        return !0
    } catch (Z) {
        return t(Z instanceof Error ? Z : Error(String(Z))), !1
    }
}


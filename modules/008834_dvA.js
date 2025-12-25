function dvA() {
    let A = [],
        Q = er();
    for (let [B, G] of Object.entries(Q)) try {
        let Z = bvA(G);
        if (!Z) continue;
        let {
            filtered: Y,
            hadAlias: J
        } = VW1(Z);
        if (J) HW1(G, Y), A.push({
            message: `Removed claude alias from ${G}. Run: unalias claude`,
            userActionRequired: !0,
            type: "alias"
        }), k(`Cleaned up claude alias from ${B} config`)
    } catch (Z) {
        t(Z instanceof Error ? Z : Error(String(Z))), A.push({
            message: `Failed to clean up ${G}: ${Z}`,
            userActionRequired: !1,
            type: "error"
        })
    }
    return A
}

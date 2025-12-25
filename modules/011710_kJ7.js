function kJ7() {
    let A = er();
    for (let [, Q] of Object.entries(A)) try {
        let B = bvA(Q);
        if (!B) continue;
        let {
            filtered: G,
            hadAlias: Z
        } = VW1(B);
        if (Z) HW1(Q, G), k(`Removed claude alias from ${Q}`)
    } catch (B) {
        k(`Failed to remove alias from ${Q}: ${B}`, {
            level: "error"
        })
    }
}

function Z65({
    manifest: A,
    userConfig: Q
}) {
    if (!A.user_config) return !1;
    let B = Q || {};
    for (let [G, Z] of Object.entries(A.user_config))
        if (Z.required) {
            let Y = B[G];
            if (R62(Y) || Array.isArray(Y) && (Y.length === 0 || Y.some(R62))) return !0
        } return !1
}

async function GB7() {
    let A = await t3(),
        Q = new Set;
    for (let [B, G] of Object.entries(A))
        if (yTA(B, G)) Q.add(B.toLowerCase());
    return Q
}

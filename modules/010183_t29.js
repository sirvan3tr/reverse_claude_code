async function t29(A) {
    try {
        let Q = await t3(),
            B = [];
        for (let [G] of A)
            if (!Q[G]) B.push(G);
        return B
    } catch (Q) {
        return t(Q instanceof Error ? Q : Error(String(Q))), []
    }
}

async function Q99(A) {
    try {
        let Q = await Iq0(),
            B = [];
        for (let G of A)
            if (!Q.includes(G)) try {
                if (await jV(G)) B.push(G)
            } catch (Z) {
                k(`Failed to check plugin ${G} in marketplace: ${Z}`)
            }
        return B
    } catch (Q) {
        return t(Q instanceof Error ? Q : Error(String(Q))), []
    }
}

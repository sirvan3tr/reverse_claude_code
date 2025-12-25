async function kc(A) {
    try {
        let Q = await uB4(A, "utf8");
        if (!Q.trim()) return [];
        return Q = B5A(Q), Q.split(`
`).filter((B) => B.trim()).map((B) => {
            try {
                return JSON.parse(B)
            } catch (G) {
                return t(Error(`Error parsing line in ${A}: ${G}`)), null
            }
        }).filter((B) => B !== null)
    } catch (Q) {
        return t(Error(`Error opening file ${A}: ${Q}`)), []
    }
}


async function NV0() {
    if (!Zd()) return null;
    let A = DM2(),
        Q = A ? UP5(A) : void 0;
    try {
        let B = await qP5(Q);
        if (!B.success) {
            if (A) return k("Remote settings: Using stale cache after fetch failure"), UL = A, A;
            return null
        }
        if (B.settings === null && A) return k("Remote settings: Cache still valid (304 Not Modified)"), UL = A, A;
        let G = B.settings || {};
        if (Object.keys(G).length > 0) {
            let Y = await XM2(A, G);
            if (!IM2(Y)) return k("Remote settings: User rejected new settings, using cached settings"), A;
            return UL = G, LP5(G), k("Remote settings: Applied new settings successfully"), G
        }
        UL = G;
        try {
            let Y = kY1();
            if (UV0(Y)) KM2(Y), k("Remote settings: Deleted cached file (404 response)")
        } catch (Y) {
            k(`Remote settings: Failed to delete cached file - ${Y instanceof Error?Y.message:"unknown error"}`)
        }
        return G
    } catch {
        if (A) return k("Remote settings: Using stale cache after error"), UL = A, A;
        return null
    }
}


function OxB(A) {
    if (!(A && [429, 503].includes(A.status))) return;
    try {
        for (let Z of H$3) {
            let Y = LxB(A, Z);
            if (Y === 0 || Y) return Y * (Z === nt1 ? 1000 : 1)
        }
        let Q = A.headers.get(nt1);
        if (!Q) return;
        let G = Date.parse(Q) - Date.now();
        return Number.isFinite(G) ? Math.max(0, G) : void 0
    } catch (Q) {
        return
    }
}


function Bs3(A) {
    if (!TA2(A)) return !1;
    if (!yK()) return !0;
    try {
        let Q = process.ppid;
        for (let B = 0; B < 10; B++) {
            if (Q === A) return !0;
            if (Q === 0 || Q === 1) break;
            let G = pcA(Q),
                Z = G ? parseInt(G) : null;
            if (!Z || Z === Q) break;
            Q = Z
        }
        return !1
    } catch (Q) {
        return !1
    }
}


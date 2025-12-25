function x23() {
    let A = jA();
    return SN.map((Q) => {
        let B = PC(Q);
        if (!B) return;
        try {
            if (!A.statSync(B).isFile()) return
        } catch {
            return
        }
        return NA1.dirname(B)
    }).filter((Q) => Q !== void 0)
}


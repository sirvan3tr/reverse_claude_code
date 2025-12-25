async function yc2(A, Q = !1) {
    if (!A && !Q) return [];
    if (v5().fileSuggestion?.type === "command") {
        let B = {
            ...aF(),
            query: A
        };
        return (await q$0(B)).slice(0, FDA).map(rvA)
    }
    if (A === "" || A === "." || A === "./") {
        let B = await Pr5();
        return $$0(), B.slice(0, FDA).map(rvA)
    }
    try {
        let G = Date.now() - Pc2 > Ur5;
        if (!svA && tvA.length === 0) {
            if ($$0(), DDA) await DDA
        } else if (G) $$0();
        let Z = A,
            Y = "." + TW.sep;
        if (A.startsWith(Y)) Z = A.substring(2);
        if (Z.startsWith("~")) Z = q4(Z);
        return await Tr5(svA, tvA, Z)
    } catch (B) {
        return t(B), []
    }
}


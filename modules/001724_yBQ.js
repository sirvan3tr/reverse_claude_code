function yBQ(A, Q) {
    try {
        if (!A || A.trim() === "") return JSON.stringify([Q], null, 4);
        let B = B5A(A),
            G = Vq1(B);
        if (Array.isArray(G)) {
            let Z = G.length,
                X = TBQ(B, Z === 0 ? [0] : [Z], Q, {
                    formattingOptions: {
                        insertSpaces: !0,
                        tabSize: 4
                    },
                    isArrayInsertion: !0
                });
            if (!X || X.length === 0) {
                let I = [...G, Q];
                return JSON.stringify(I, null, 4)
            }
            return PBQ(B, X)
        } else return JSON.stringify([Q], null, 4)
    } catch (B) {
        return t(B), JSON.stringify([Q], null, 4)
    }
}

async function Tr5(A, Q, B) {
    if (A) try {
        return A.search(B, FDA).map((W) => rvA(W.path, W.score))
    } catch (I) {
        k(`[FileIndex] Rust search failed, falling back to Fuse.js: ${I instanceof Error?I.message:String(I)}`), t(I)
    }
    k("[FileIndex] Using Fuse.js fallback for search");
    let G = [...new Set(Q)];
    if (!B) {
        let I = new Set;
        for (let W of G) {
            let K = W.split(TW.sep)[0];
            if (K) {
                if (I.add(K), I.size >= FDA) break
            }
        }
        return [...I].sort().map(rvA)
    }
    let Z = G.map((I) => {
            return {
                path: I,
                filename: TW.basename(I),
                testPenalty: I.includes("test") ? 1 : 0
            }
        }),
        Y = B.lastIndexOf(TW.sep);
    if (Y > 2) Z = Z.filter((I) => {
        return I.path.substring(0, Y).startsWith(B.substring(0, Y))
    });
    let X = new Wq(Z, {
        includeScore: !0,
        threshold: 0.5,
        keys: [{
            name: "path",
            weight: 1
        }, {
            name: "filename",
            weight: 2
        }]
    }).search(B, {
        limit: FDA
    });
    return X = X.sort((I, W) => {
        if (I.score === void 0 || W.score === void 0) return 0;
        if (Math.abs(I.score - W.score) > 0.05) return I.score - W.score;
        return I.item.testPenalty - W.item.testPenalty
    }), X.map((I) => I.item.path).slice(0, FDA).map(rvA)
}


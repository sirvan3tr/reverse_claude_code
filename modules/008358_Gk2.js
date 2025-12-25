function Gk2(A, Q, B, G) {
    if (A.length !== 3) throw Error(`Wrong number of arguments to \`#${B}\` predicate. Expected 2, got ${A.length-1}`);
    if (!tv2(A[1])) throw Error(`First argument of \`#${B}\` predicate must be a capture. Got "${A[1].value}"`);
    let Z = B === "eq?" || B === "any-eq?",
        Y = !B.startsWith("any-");
    if (tv2(A[2])) {
        let J = A[1].name,
            X = A[2].name;
        G[Q].push((I) => {
            let W = [],
                K = [];
            for (let H of I) {
                if (H.name === J) W.push(H.node);
                if (H.name === X) K.push(H.node)
            }
            let V = _0((H, D, F) => {
                return F ? H.text === D.text : H.text !== D.text
            }, "compare");
            return Y ? W.every((H) => K.some((D) => V(H, D, Z))) : W.some((H) => K.some((D) => V(H, D, Z)))
        })
    } else {
        let J = A[1].name,
            X = A[2].value,
            I = _0((K) => K.text === X, "matches"),
            W = _0((K) => K.text !== X, "doesNotMatch");
        G[Q].push((K) => {
            let V = [];
            for (let D of K)
                if (D.name === J) V.push(D.node);
            let H = Z ? I : W;
            return Y ? V.every(H) : V.some(H)
        })
    }
}


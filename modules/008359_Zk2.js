function Zk2(A, Q, B, G) {
    if (A.length !== 3) throw Error(`Wrong number of arguments to \`#${B}\` predicate. Expected 2, got ${A.length-1}.`);
    if (A[1].type !== "capture") throw Error(`First argument of \`#${B}\` predicate must be a capture. Got "${A[1].value}".`);
    if (A[2].type !== "string") throw Error(`Second argument of \`#${B}\` predicate must be a string. Got @${A[2].name}.`);
    let Z = B === "match?" || B === "any-match?",
        Y = !B.startsWith("any-"),
        J = A[1].name,
        X = new RegExp(A[2].value);
    G[Q].push((I) => {
        let W = [];
        for (let V of I)
            if (V.name === J) W.push(V.node.text);
        let K = _0((V, H) => {
            return H ? X.test(V) : !X.test(V)
        }, "test");
        if (W.length === 0) return !Z;
        return Y ? W.every((V) => K(V, Z)) : W.some((V) => K(V, Z))
    })
}


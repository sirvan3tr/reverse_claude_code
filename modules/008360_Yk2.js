function Yk2(A, Q, B, G) {
    if (A.length < 2) throw Error(`Wrong number of arguments to \`#${B}\` predicate. Expected at least 1. Got ${A.length-1}.`);
    if (A[1].type !== "capture") throw Error(`First argument of \`#${B}\` predicate must be a capture. Got "${A[1].value}".`);
    let Z = B === "any-of?",
        Y = A[1].name,
        J = A.slice(2);
    if (!J.every(YE0)) throw Error(`Arguments to \`#${B}\` predicate must be strings.".`);
    let X = J.map((I) => I.value);
    G[Q].push((I) => {
        let W = [];
        for (let K of I)
            if (K.name === Y) W.push(K.node.text);
        if (W.length === 0) return !Z;
        return W.every((K) => X.includes(K)) === Z
    })
}


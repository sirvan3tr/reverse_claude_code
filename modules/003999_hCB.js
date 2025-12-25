var hCB, M6 = (A) => {
    let Q = new Headers,
        B = new Set;
    for (let G of A) {
        let Z = new Set;
        for (let [Y, J] of V83(G)) {
            let X = Y.toLowerCase();
            if (!Z.has(X)) Q.delete(Y), Z.add(X);
            if (J === null) Q.delete(Y), B.add(X);
            else Q.append(Y, J), B.delete(X)
        }
    }
    return {
        [hCB]: !0,
        values: Q,
        nulls: B
    }
};

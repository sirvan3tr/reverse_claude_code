function T77(A) {
    let Q = new Map;
    for (let G of A) {
        let Z = pbA(G.filePath),
            Y = Q.get(Z) ?? [];
        Y.push(G), Q.set(Z, Y)
    }
    let B = [];
    for (let [G, Z] of Q) {
        let Y = Z.filter((J) => rL0(J.filePath));
        if (Y.length > 0) {
            let J = Y[0];
            if (Y.length > 1) k(`Multiple skill files found in ${G}, using ${hH1(J.filePath)}`);
            B.push(J)
        } else B.push(...Z)
    }
    return B
}


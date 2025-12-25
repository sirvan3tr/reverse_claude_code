function jR0(A, Q = process.argv) {
    for (let B = 0; B < Q.length; B++) {
        let G = Q[B];
        if (G?.startsWith(`${A}=`)) return G.slice(A.length + 1);
        if (G === A && B + 1 < Q.length) return Q[B + 1]
    }
    return
}


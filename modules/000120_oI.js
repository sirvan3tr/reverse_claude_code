function oI(A, Q) {
    let B = performance.now();
    try {
        return Q()
    } finally {
        let G = performance.now() - B;
        if (G > PC9) k(`[SLOW OPERATION DETECTED] fs.${A} (${G.toFixed(1)}ms)`)
    }
}


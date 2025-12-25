function Fo5(A) {
    let Q = jA();
    try {
        if (Q.existsSync(A)) {
            let B = Q.readlinkSync(A),
                G = Rb(Mb(A), B);
            if (Q.existsSync(G) && YDA(G)) return G
        }
    } catch {}
    return null
}


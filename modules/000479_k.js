function k(A, {
    level: Q
} = {
    level: "debug"
}) {
    if (!Tw9(A)) return;
    if (FP0 && A.includes(`
`)) A = JSON.stringify(A);
    let G = `${new Date().toISOString()} [${Q.toUpperCase()}] ${A.trim()}
`;
    if (Lx()) {
        hf(G);
        return
    }
    Pw9().write(G)
}


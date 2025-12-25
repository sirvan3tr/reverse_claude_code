function V3(A, Q, B = {}) {
    let G = Os3();
    if (!G) return;
    let Z = {
            timestamp: new Date().toISOString(),
            level: A,
            event: Q,
            data: B
        },
        Y = jA();
    if (!Y.existsSync(rA2(G))) Y.mkdirSync(rA2(G));
    Y.appendFileSync(G, JSON.stringify(Z) + `
`)
}


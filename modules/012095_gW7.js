function gW7(A) {
    let Q = jA();
    try {
        Q.statSync(A)
    } catch {
        return []
    }
    return Q.readdirSync(A).filter((G) => G.isFile() && G.name.endsWith(".jsonl")).map((G) => sH9(A, G.name)).sort((G, Z) => {
        let Y = Q.statSync(G);
        return Q.statSync(Z).mtime.getTime() - Y.mtime.getTime()
    })
}


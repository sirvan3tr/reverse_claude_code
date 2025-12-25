function bBA(A) {
    let Q = A.trim(),
        B = [/github\.com[:/]([^/]+\/[^/.]+?)(\.git)?$/, /github\.com[:/]([^/]+\/[^/.]+)$/];
    for (let G of B) {
        let Z = Q.match(G);
        if (Z && Z[1]) return k(`Parsed repository: ${Z[1]} from ${Q}`), Z[1]
    }
    if (!Q.includes("://") && !Q.includes("@") && Q.includes("/")) {
        let G = Q.split("/");
        if (G.length === 2 && G[0] && G[1]) {
            let Z = G[1].replace(/\.git$/, "");
            return `${G[0]}/${Z}`
        }
    }
    return k(`Could not parse repository from: ${Q}`), null
}

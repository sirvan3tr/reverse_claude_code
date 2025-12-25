function E93(A = !1) {
    let Q = process.cwd(),
        B = [];
    for (let G of qLA) B.push(yg.resolve(Q, G)), B.push(`**/${G}`);
    for (let G of xA1()) B.push(yg.resolve(Q, G)), B.push(`**/${G}/**`);
    if (B.push(yg.resolve(Q, ".git/hooks")), B.push("**/.git/hooks/**"), !A) B.push(yg.resolve(Q, ".git/config")), B.push("**/.git/config");
    return [...new Set(B)]
}


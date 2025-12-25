function EX7({
    patternRoot: A,
    pattern: Q,
    rootPath: B
}) {
    let G = cs.join(A, Q);
    if (A === B) return PM0(Q);
    else if (G.startsWith(`${B}${o$}`)) {
        let Z = G.slice(B.length);
        return PM0(Z)
    } else {
        let Z = cs.relative(B, A);
        if (!Z || Z.startsWith(`..${o$}`) || Z === "..") return null;
        else {
            let Y = cs.join(Z, Q);
            return PM0(Y)
        }
    }
}


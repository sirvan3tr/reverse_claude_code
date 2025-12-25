function L12(A) {
    let Q = jA(),
        B = new Map,
        G = Q.readdirSync(A);
    for (let Z of G) {
        if (!Z.isFile() || !Z.name.endsWith(".jsonl")) continue;
        let Y = J$(Ps3(Z.name, ".jsonl"));
        if (!Y) continue;
        let J = LR(A, Z.name);
        try {
            let X = Q.statSync(J);
            B.set(Y, {
                path: J,
                mtime: X.mtime.getTime()
            })
        } catch {
            k(`Failed to stat session file: ${J}`)
        }
    }
    return B
}

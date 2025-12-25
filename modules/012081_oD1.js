function oD1(A, Q, B, G) {
    let Z = {
        messages: 0,
        errors: 0
    };
    if (!G.existsSync(A)) return Z;
    let J = G.readdirSync(A).filter((X) => X.isFile() && X.name.endsWith(B));
    for (let X of J) try {
        let I = $q(A, X.name);
        if (G.statSync(I).mtime < Q) G.unlinkSync(I), Z.messages++
    } catch {
        Z.errors++
    }
    try {
        if (G.isDirEmptySync(A)) G.rmdirSync(A)
    } catch {
        Z.errors++
    }
    return Z
}


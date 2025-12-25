function sj2() {
    let A = jA(),
        Q = KyA();
    if (!A.existsSync(Q)) return null;
    return A.readFileSync(Q, {
        encoding: "utf-8"
    })
}


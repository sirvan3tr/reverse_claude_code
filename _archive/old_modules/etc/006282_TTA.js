async function TTA(A) {
    let Q = jA(),
        B = Zm();
    try {
        Q.statSync(B)
    } catch {
        return []
    }
    let Z = Q.readdirSync(B).filter((Y) => Y.isDirectory()).map((Y) => LR(B, Y.name));
    return w50(Z, !1, A)
}

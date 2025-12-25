function Yp2() {
    let A = lC0();
    if (!A) return null;
    let Q = jA(),
        B = A.startsWith("~") ? A.replace("~", KW1()) : A;
    try {
        if (Q.existsSync(B)) {
            let G = Q.statSync(B);
            if (G.isFile() || G.isSymbolicLink()) return A
        }
    } catch {}
    return null
}

function Jz(A) {
    let Q = rC(A);
    if (!jA().existsSync(Q)) return null;
    try {
        return jA().readFileSync(Q, {
            encoding: "utf-8"
        })
    } catch (B) {
        return t(B instanceof Error ? B : Error(String(B))), null
    }
}


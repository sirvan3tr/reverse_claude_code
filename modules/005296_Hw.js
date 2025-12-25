function Hw() {
    let A = I_A(vQ(), "plans");
    if (!jA().existsSync(A)) try {
        jA().mkdirSync(A)
    } catch (Q) {
        t(Q instanceof Error ? Q : Error(String(Q)))
    }
    return A
}


function Eo5(A) {
    let Q = _b(),
        B = jA(),
        G = uvA(Q, A);
    try {
        if (B.existsSync(G)) B.unlinkSync(G), k(`Force-removed lock file at ${G}`)
    } catch (Z) {
        k(`Failed to force-remove lock file: ${Z instanceof Error?Z.message:String(Z)}`)
    }
}

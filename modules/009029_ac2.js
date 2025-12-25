async function ac2(A, Q, B) {
    let G = kZA();
    if (G !== "bash" && G !== "zsh") return [];
    try {
        let {
            prefix: Z,
            completionType: Y
        } = Ks5(A, Q);
        if (!Z) return [];
        return (await Ds5(G, Z, Y, B)).map((X) => ({
            ...X,
            metadata: {
                ...X.metadata,
                inputSnapshot: A
            }
        }))
    } catch (Z) {
        return k(`Shell completion failed: ${Z}`), []
    }
}

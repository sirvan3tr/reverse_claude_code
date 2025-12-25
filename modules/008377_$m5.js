async function $m5(A) {
    if (await Fk2(), !A || A.length > Vm5 || !gHA || !eyA) return null;
    try {
        let Q = gHA.parse(A),
            B = Q?.rootNode;
        if (!B) return null;
        let G = Ek2(B),
            Z = Um5(G);
        return {
            tree: Q,
            rootNode: B,
            envVars: Z,
            commandNode: G,
            originalCommand: A
        }
    } catch {
        return null
    }
}


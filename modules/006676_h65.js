function h65() {
    try {
        let A = new Set,
            Q = ma();
        for (let B of Object.values(Q.plugins))
            for (let G of B) A.add(G.installPath);
        return A
    } catch (A) {
        return k(`Failed to load installed plugins: ${A}`), null
    }
}


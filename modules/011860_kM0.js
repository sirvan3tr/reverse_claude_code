function kM0(A) {
    let Q = jA();
    if (!Q.existsSync(A)) return {
        settings: null,
        errors: []
    };
    try {
        let {
            resolvedPath: B
        } = eX(Q, A), G = WF(B);
        if (G.trim() === "") return {
            settings: {},
            errors: []
        };
        let Z = R5(G, !1),
            Y = Hm.safeParse(Z);
        if (!Y.success) return {
            settings: null,
            errors: HD0(Y.error, A)
        };
        return {
            settings: Y.data,
            errors: []
        }
    } catch (B) {
        return RX7(B, A), {
            settings: null,
            errors: []
        }
    }
}


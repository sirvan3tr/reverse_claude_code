function nH9(A, Q, B) {
    let G = {
        messages: 0,
        errors: 0
    };
    try {
        let Z = jA().readdirSync(A);
        for (let Y of Z) try {
            if (RW7(Y.name) < Q)
                if (jA().unlinkSync($q(A, Y.name)), B) G.messages++;
                else G.errors++
        } catch (J) {
            t(J)
        }
    } catch (Z) {
        if (Z instanceof Error && "code" in Z && Z.code !== "ENOENT") t(Z)
    }
    return G
}

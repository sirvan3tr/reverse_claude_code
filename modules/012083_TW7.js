function TW7(A, Q, B = !0) {
    let G = yfA(),
        Z = {
            messages: 0,
            errors: 0
        },
        Y = jA();
    try {
        if (!Y.existsSync(A)) return Z;
        let J = oD1(A, G, Q, Y);
        if (Z.messages += J.messages, Z.errors += J.errors, B) try {
            if (Y.isDirEmptySync(A)) Y.rmdirSync(A)
        } catch {}
    } catch {
        Z.errors++
    }
    return Z
}


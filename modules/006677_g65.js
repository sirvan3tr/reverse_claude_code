function g65(A, Q) {
    let B = BZ0(A);
    if (!QZ0(B)) {
        f51(A);
        return
    }
    try {
        let G = S65(B).mtimeMs;
        if (Q - G > k65) t62(A, {
            recursive: !0,
            force: !0
        })
    } catch (G) {
        k(`Failed to delete orphaned version: ${A}: ${G}`)
    }
}


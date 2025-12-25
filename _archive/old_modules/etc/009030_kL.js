function kL(A, Q) {
    let B = tr5(A) ? A : er5(Q || jA().cwd(), A);
    if (!jA().existsSync(B)) throw Error(`Path "${B}" does not exist`);
    let G = jA().realpathSync(B);
    LT0(G);
    try {
        n("tengu_shell_set_cwd", {
            success: !0
        })
    } catch (Z) {}
}

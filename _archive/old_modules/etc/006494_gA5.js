function gA5(A, Q, B = !1) {
    if (A instanceof ux) {
        if (A.interrupted) throw new gx(`Bash command interrupted for pattern "${Q}": [Command interrupted]`);
        let Y = CQ2(A.stdout, A.stderr, B);
        throw new gx(`Bash command failed for pattern "${Q}": ${Y}`)
    }
    let G = A instanceof Error ? A.message : String(A),
        Z = B ? `[Error: ${G}]` : `[Error]
${G}`;
    throw new gx(Z)
}

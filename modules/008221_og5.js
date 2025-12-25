function og5(A, Q) {
    return A.reduce((B, G) => {
        let Z = Q.options.tools.find((X) => X.name === G.name),
            Y = Z?.inputSchema.safeParse(G.input),
            J = Y?.success ? Boolean(Z?.isConcurrencySafe(Y.data)) : !1;
        if (J && B[B.length - 1]?.isConcurrencySafe) B[B.length - 1].blocks.push(G);
        else B.push({
            isConcurrencySafe: J,
            blocks: [G]
        });
        return B
    }, [])
}

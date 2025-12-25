function XQ2(A, Q) {
    let G = jA().readFileSync(A, {
            encoding: "utf-8"
        }),
        Z = JSON.parse(G),
        Y = Q.safeParse(Z);
    if (!Y.success) throw new HU(`Invalid schema: ${Y.error?.errors.map((J)=>`${J.path.join(".")}: ${J.message}`).join(", ")}`, A, Z);
    return Y.data
}

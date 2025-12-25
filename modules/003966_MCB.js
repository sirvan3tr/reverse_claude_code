function MCB(A, Q) {
    let B = q4(A),
        G = jA().readFileSync(B, {
            encoding: "utf-8"
        }),
        Z = JSON.parse(G),
        Y = Z.metadata.language_info?.name ?? "python";
    if (Q) {
        let J = Z.cells.find((X) => X.id === Q);
        if (!J) throw Error(`Cell with ID "${Q}" not found in notebook`);
        return [OCB(J, Z.cells.indexOf(J), Y, !0)]
    }
    return Z.cells.map((J, X) => OCB(J, X, Y, !1))
}


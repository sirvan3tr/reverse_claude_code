function FQ2(A, Q, B) {
    let G = TR(),
        Z = G.plugins[A];
    if (!Z) return;
    if (G.plugins[A] = Z.filter((Y) => !(Y.scope === Q && Y.projectPath === B)), G.plugins[A].length === 0) delete G.plugins[A];
    Q70(G), k(`Removed installation for ${A} at scope ${Q}`)
}


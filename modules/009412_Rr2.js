function Rr2(A, Q) {
    let B = new RegExp(`^\\s+${Q}:\\s*\\n\\s+specifier:[^\\n]*\\n\\s+version:\\s*([\\d.]+(?:-[\\w.]+)?)`, "m"),
        G = A.match(B);
    if (G?.[1]) return G[1];
    let Z = new RegExp(`['"]?${Q}@([\\d.]+(?:-[\\w.]+)?)['"]?:`);
    return A.match(Z)?.[1] ?? null
}


function Sj2(A, Q) {
    let B = Kd.get(A);
    if (B) k(`Hooks: Adding stderr to ${A}: ${Q.substring(0,50)}...`), B.stderr += Q;
    else k(`Hooks: Attempted to add stderr to unknown process ${A}`)
}

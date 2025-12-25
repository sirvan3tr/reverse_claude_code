function Pj2(A, Q) {
    let B = Kd.get(A);
    if (B) k(`Hooks: Adding stdout to ${A}: ${Q.substring(0,50)}...`), B.stdout += Q;
    else k(`Hooks: Attempted to add output to unknown process ${A}`)
}


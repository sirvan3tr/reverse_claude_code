function JB3(A) {
    let Q = xDB(A.trim()),
        B = yDB(Q);
    if (PDB.test(B)) return B;
    return null
}

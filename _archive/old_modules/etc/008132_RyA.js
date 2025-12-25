async function RyA(A, Q) {
    let B = await J_A(A, Q);
    if (B !== null) return B;
    return await dmB(A, Q)
}

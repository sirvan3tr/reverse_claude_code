async function azB() {
    let A = await H11();
    if (!A) return null;
    let Q = M63(A);
    if (!Q) return null;
    return L63("sha256").update(Q).digest("hex").substring(0, 16)
}

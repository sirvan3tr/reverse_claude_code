async function OA2() {
    if (S81) S81.abort();
    S81 = r9();
    let A = S81.signal;
    await Zs3();
    let Q = Date.now();
    while (Date.now() - Q < 30000 && !A.aborted) {
        let B = await LTA(!1);
        if (A.aborted) return null;
        if (B.length === 1) return B[0];
        await new Promise((G) => setTimeout(G, 1000))
    }
    return null
}

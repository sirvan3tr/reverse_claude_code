async function Dk2(A) {
    let Q = zm5(A);
    if (!Q) return null;
    let B = await Q.arrayBuffer();
    return new Uint8Array(B)
}

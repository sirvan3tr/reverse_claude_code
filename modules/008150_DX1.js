async function DX1(A) {
    let Q = [];
    for await (let B of A) Q.push(B);
    return Q
}

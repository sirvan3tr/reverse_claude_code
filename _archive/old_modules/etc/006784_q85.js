async function q85(A, Q, B) {
    for (let G = 0; G < A.length; G += Q) {
        let Z = A.slice(G, G + Q);
        await Promise.all(Z.map(B))
    }
}

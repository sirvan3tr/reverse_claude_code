function OfA(A, Q, B) {
    let G = A.find((Y) => Y.name === Q);
    if (G) return G;
    let Z = B?.[Q];
    if (Z) return A.find((Y) => Y.name === Z);
    return
}


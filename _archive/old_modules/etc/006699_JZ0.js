function JZ0(A, Q) {
    let B = ZZ0(A, Q),
        G = ZZ0(A) + YZ0;
    if (!B.startsWith(G) && B !== ZZ0(A)) throw Error(`Path traversal detected: "${Q}" would escape the base directory`);
    return B
}

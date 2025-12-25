function pG(A, Q, B) {
    let G = F1A();
    if (!G) return B;
    let Z = G.client.getExperiment(A);
    if (!Z) return B;
    return Z.get(Q, B)
}


async function HV1(A) {
    let Q = [...e07, ...AQ7],
        B = await Promise.all(Q.map((G) => G.isRelevant(A)));
    return Q.filter((G, Z) => B[Z]).filter((G) => VV1(G.id) >= G.cooldownSessions)
}

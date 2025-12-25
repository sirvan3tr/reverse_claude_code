function KA4(A, Q) {
    let B = Q.split("."),
        G = A;
    for (let Z = 0; Z < B.length; Z++)
        if (G && typeof G === "object" && B[Z] in G) G = G[B[Z]];
        else return null;
    return G
}


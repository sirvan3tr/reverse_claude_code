function F49(A, Q) {
    let B = new Map;
    for (let G of A) {
        let Z = "uri" in G ? G.uri : G.location.uri,
            Y = VbA(Z, Q),
            J = B.get(Y);
        if (J) J.push(G);
        else B.set(Y, [G])
    }
    return B
}


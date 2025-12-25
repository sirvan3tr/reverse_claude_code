function w$3(A) {
    let Q = new URLSearchParams;
    for (let [B, G] of Object.entries(A))
        if (Array.isArray(G))
            for (let Z of G) Q.append(B, Z.toString());
        else Q.append(B, G.toString());
    return Q.toString()
}

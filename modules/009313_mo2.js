function mo2(A) {
    let Q = new Map;
    for (let [B, G] of Object.entries(A))
        if (G.type === "image") {
            let Z = PU0(G);
            if (Z) Q.set(Number(B), Z)
        } return Q
}


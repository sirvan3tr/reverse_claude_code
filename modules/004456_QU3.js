function QU3(A) {
    let Q = [];
    for (let [B, G] of A) {
        let Z = G ? `${B}/${G}` : B;
        Q.push(Z)
    }
    return Q.join(" ")
}


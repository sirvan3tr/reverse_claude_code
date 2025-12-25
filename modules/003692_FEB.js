function FEB(A) {
    let Q = [],
        B = yg.dirname(A);
    while (B !== "/" && B !== ".") {
        Q.push(B);
        let G = yg.dirname(B);
        if (G === B) break;
        B = G
    }
    return Q
}


function SIB(A) {
    let Q = "";
    for (let B = 0; B < A.length; B++) {
        let G = A[B];
        if (B === 0) Q += RN(G.styles);
        else Q += RN(Wv(A[B - 1].styles, G.styles));
        if (Q += G.value, B === A.length - 1) Q += RN(Wv(G.styles, []))
    }
    return Q
}

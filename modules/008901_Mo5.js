function Mo5(A) {
    if (typeof A == "string") return A;
    let Q = A + "";
    return Q == "0" && 1 / A == -Oo5 ? "-0" : Q
}


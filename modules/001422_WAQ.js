function WAQ(A) {
    let Q = Object.keys(A);
    return Q.length > 0 && Q.filter((B) => B[0] === "$").length === Q.length
}


function RU3(A) {
    let Q = Object.keys(A.responses);
    return Q.length === 0 || Q.length === 1 && Q[0] === "default"
}


function VQ4(A) {
    return o1.matchAll(/\w+|\[(\w*)]/g, A).map((Q) => {
        return Q[0] === "[]" ? "" : Q[1] || Q[0]
    })
}


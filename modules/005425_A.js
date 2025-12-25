function __A(A, Q = (B) => B.message) {
    let B = {},
        G = [];
    for (let Z of A.issues)
        if (Z.path.length > 0) B[Z.path[0]] = B[Z.path[0]] || [], B[Z.path[0]].push(Q(Z));
        else G.push(Q(Z));
    return {
        formErrors: G,
        fieldErrors: B
    }
}


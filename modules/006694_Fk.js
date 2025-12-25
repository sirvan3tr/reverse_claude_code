function Fk(A, Q) {
    let B = da(),
        [G, Z] = A.split("@"),
        Y = (Z || "unknown").replace(/[^a-zA-Z0-9\-_]/g, "-"),
        J = (G || A).replace(/[^a-zA-Z0-9\-_]/g, "-"),
        X = Q.replace(/[^a-zA-Z0-9\-_.]/g, "-");
    return H3(B, Y, J, X)
}


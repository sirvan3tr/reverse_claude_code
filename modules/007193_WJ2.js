function WJ2(A) {
    let Q = $SA.createHash("sha256");
    return Q.update(A), LJ0(Q.digest())
}


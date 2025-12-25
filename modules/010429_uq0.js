function uq0() {
    let A = iV1(),
        Q = A.map((B) => B.isEnabled());
    return A.filter((B, G) => Q[G]).map((B) => B.name)
}


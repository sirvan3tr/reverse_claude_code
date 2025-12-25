function yW1(A, {
    errors: Q = 0,
    currentLocation: B = 0,
    expectedLocation: G = 0,
    distance: Z = P6.distance,
    ignoreLocation: Y = P6.ignoreLocation
} = {}) {
    let J = Q / A.length;
    if (Y) return J;
    let X = Math.abs(G - B);
    if (!Z) return X ? 1 : J;
    return J + X / Z
}


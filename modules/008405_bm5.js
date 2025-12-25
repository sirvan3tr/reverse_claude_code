function bm5(A, Q, B, G) {
    let Z = jk2(A),
        Y = km5(Z);
    if (Y.length === 0) return {
        behavior: "passthrough",
        message: "Empty command - no paths to validate"
    };
    let [J, ...X] = Y;
    if (!J || !Pm5.includes(J)) return {
        behavior: "passthrough",
        message: `Command '${J}' is not a path-restricted command`
    };
    return vm5(J)(X, Q, B, G)
}


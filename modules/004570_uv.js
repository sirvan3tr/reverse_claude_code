function uv(A) {
    let {
        parameterPath: Q,
        mapper: B
    } = A, G;
    if (typeof Q === "string") G = Q;
    else if (Array.isArray(Q)) G = Q.join(".");
    else G = B.serializedName;
    return G
}

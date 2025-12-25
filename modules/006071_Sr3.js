function Sr3(A, Q) {
    let B = A.client_secret !== void 0;
    if (Q.length === 0) return B ? "client_secret_post" : "none";
    if ("token_endpoint_auth_method" in A && A.token_endpoint_auth_method && Pr3(A.token_endpoint_auth_method) && Q.includes(A.token_endpoint_auth_method)) return A.token_endpoint_auth_method;
    if (B && Q.includes("client_secret_basic")) return "client_secret_basic";
    if (B && Q.includes("client_secret_post")) return "client_secret_post";
    if (Q.includes("none")) return "none";
    return B ? "client_secret_post" : "none"
}


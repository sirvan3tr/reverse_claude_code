function cr3(A, Q, B) {
    return new URLSearchParams({
        grant_type: "authorization_code",
        code: A,
        code_verifier: Q,
        redirect_uri: String(B)
    })
}

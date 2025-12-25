function zW7(A) {
    let Q = Q9(A, "frustrated"),
        B = Q9(A, "pr_request");
    return {
        isFrustrated: Q === "true",
        hasPRRequest: B === "true"
    }
}
